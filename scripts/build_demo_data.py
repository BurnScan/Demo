"""Build the compact demo dataset for the Burnscan product-demo video.

Reads the real artifacts / parquet outputs at the repo root and writes small
JSON files into src/data. Run from the repo root:

    uv run python burnscan-demo/scripts/build_demo_data.py
"""

from __future__ import annotations

import json
import os
import tempfile
import urllib.request
import zipfile
from pathlib import Path

import duckdb
import geopandas as gpd
from shapely.geometry import box
from shapely.ops import unary_union

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(__file__).resolve().parents[1] / "src" / "data"
os.chdir(ROOT)
OUT.mkdir(parents=True, exist_ok=True)

BBOX = (102.2, 9.7, 107.8, 14.9)

con = duckdb.connect()


def write(name: str, payload) -> None:
    path = OUT / name
    path.write_text(json.dumps(payload, separators=(",", ":")))
    print(f"wrote {path.relative_to(ROOT)}  {path.stat().st_size / 1024:.0f} KB")


# ---------------------------------------------------------------- calendar
cal = json.loads((ROOT / "artifacts/province_calendar.json").read_text())
national = cal["areas"]["national"]
meta = json.loads((ROOT / "artifacts/build_meta.json").read_text())

cells = [[m, v, days, ucells, pct] for (m, v, days, ucells, pct) in national]
write(
    "calendar.json",
    {
        "years": cal["years"],
        "months": cal["months"],
        "anomaly_pct": cal["anomaly_pct"],
        "cells": cells,
        "baseline_note": cal["baseline_note"],
        "source_rows": meta["source_rows"],
        "date_min": meta["date_min"],
        "date_max": meta["date_max"],
        "cell_count": meta["cell_count"],
        "province_count": meta["province_count"],
    },
)

# ------------------------------------------------------------------- fires
# February 2026 is the strongest month in the current season: replay it on
# the map. Bins are ~2 km so the payload stays small but keeps the texture.
bins = con.sql(
    """
    SELECT
      round(longitude / 0.02) * 0.02 AS lon,
      round(latitude / 0.02) * 0.02 AS lat,
      count(*) AS n,
      min(day(date)) AS first_day
    FROM 'fires_2026.parquet'
    WHERE date BETWEEN DATE '2026-02-01' AND DATE '2026-02-28'
    GROUP BY 1, 2
    HAVING count(*) >= 2
    ORDER BY n DESC
    """
).fetchall()

daily = con.sql(
    """
    SELECT day(date) d, count(*) n
    FROM 'fires_2026.parquet'
    WHERE date BETWEEN DATE '2026-02-01' AND DATE '2026-02-28'
    GROUP BY 1 ORDER BY 1
    """
).fetchall()
daily_counts = [0] * 28
for d, n in daily:
    daily_counts[int(d) - 1] = int(n)

month = con.execute(
    """
    SELECT
      count(*) FILTER (WHERE sensor = 'MODIS') modis,
      count(*) FILTER (WHERE sensor = 'VIIRS') viirs,
      count(*) total
    FROM 'fires_2026.parquet'
    WHERE date BETWEEN DATE '2026-02-01' AND DATE '2026-02-28'
    """
).fetchall()[0]

write(
    "fires.json",
    {
        "month": "2026-02",
        "label": "February 2026",
        "total": int(month[2]),
        "modis": int(month[0]),
        "viirs": int(month[1]),
        "daily": daily_counts,
        "bins": [
            [round(float(lon), 3), round(float(lat), 3), int(n), int(first_day)]
            for lon, lat, n, first_day in bins
        ],
    },
)

# -------------------------------------------------------------------- alerts
weekly = con.sql(
    """
    SELECT province, count(*) n
    FROM 'fires_2026.parquet'
    WHERE date BETWEEN DATE '2026-02-08' AND DATE '2026-02-14'
      AND province IS NOT NULL
    GROUP BY 1 ORDER BY n DESC
    """
).fetchall()
weekly_total = con.execute(
    """
    SELECT count(*) FROM 'fires_2026.parquet'
    WHERE date BETWEEN DATE '2026-02-08' AND DATE '2026-02-14'
    """
).fetchall()[0][0]

# Percentile of that week against every trailing 7-day window in 2012-2025.
pct_sql = """
WITH daily AS (
  SELECT {col} AS key, date, count(*) n
  FROM 'fires_final.parquet'
  WHERE year(date) BETWEEN 2012 AND 2025 {where}
  GROUP BY 1, 2
),
keys AS (SELECT DISTINCT key FROM daily),
grid AS (
  SELECT k.key, d.date, coalesce(daily.n, 0) n
  FROM (SELECT unnest(generate_series(DATE '2012-01-01', DATE '2025-12-31',
                                      INTERVAL 1 DAY))::DATE AS date) d
  CROSS JOIN keys k
  LEFT JOIN daily USING (key, date)
),
roll AS (
  SELECT key, date,
         sum(n) OVER (PARTITION BY key ORDER BY date
                      ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) s
  FROM grid
)
SELECT key, round(100.0 * count(*) FILTER (WHERE s <= $value) / count(*), 1) pct
FROM roll GROUP BY 1
"""

national_pct = con.execute(
    pct_sql.format(col="'national'", where=""),
    {"value": weekly_total},
).fetchall()[0][1]

province_names = ["Preah Vihear", "Stung Treng", "Mondul Kiri", "Ratanak Kiri"]
province_pcts: dict[str, float] = {}
# Compute each province against its own weekly total.
for name, total in weekly:
    if name in province_names:
        p = con.execute(
            """
            WITH daily AS (
              SELECT date, count(*) n FROM 'fires_final.parquet'
              WHERE year(date) BETWEEN 2012 AND 2025 AND province = $name
              GROUP BY 1
            ),
            grid AS (
              SELECT d.date, coalesce(daily.n, 0) n
              FROM (SELECT unnest(generate_series(DATE '2012-01-01', DATE '2025-12-31',
                                                  INTERVAL 1 DAY))::DATE AS date) d
              LEFT JOIN daily USING (date)
            ),
            roll AS (
              SELECT sum(n) OVER (ORDER BY date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) s
              FROM grid
            )
            SELECT round(100.0 * count(*) FILTER (WHERE s <= $value) / count(*), 1)
            FROM roll
            """,
            {"name": name, "value": int(total)},
        ).fetchall()[0][0]
        province_pcts[name] = p

lookup = {name: int(n) for name, n in weekly}
alerts = []
for name, severity, months in [
    ("Preah Vihear", "critical", [1, 2]),
    ("Stung Treng", "critical", [1, 2]),
    ("Mondul Kiri", "warning", [1, 2]),
    ("Ratanak Kiri", "watch", [1, 2]),
]:
    alerts.append(
        {
            "area": name,
            "severity": severity,
            "total": lookup[name],
            "percentile": int(round(province_pcts[name])),
            "days_early": -12,
            "onset": "2026-01-24",
            "critical_months": months,
        }
    )

write(
    "alerts.json",
    {
        "window_start": "2026-02-08",
        "data_date": "2026-02-14",
        "available": True,
        "stale": False,
        "bands": {"critical": 99, "warning": 95, "watch": 90},
        "alerts": alerts,
        "national": {"total": int(weekly_total), "percentile": int(round(national_pct))},
    },
)

# ----------------------------------------------------------------------- geo
provinces = gpd.read_file(ROOT / "artifacts/boundary.geojson")
provinces = provinces.set_crs(4326, allow_override=True)

def natural_earth(name: str, member: str) -> str:
    """Download + cache a Natural Earth layer, return the shapefile path."""
    cache = Path(tempfile.gettempdir()) / "burnscan-ne" / name
    shp = cache / member
    if shp.exists():
        return str(shp)
    cache.mkdir(parents=True, exist_ok=True)
    url = f"https://naciscdn.org/naturalearth/50m/physical/{name}.zip"
    with urllib.request.urlopen(url) as response:
        payload = response.read()
    archive = cache / f"{name}.zip"
    archive.write_bytes(payload)
    with zipfile.ZipFile(archive) as zf:
        zf.extractall(cache)
    return str(shp)


clip = box(*BBOX)
lakes = gpd.read_file(
    natural_earth("ne_50m_lakes", "ne_50m_lakes.shp"), bbox=BBOX
)
lakes = lakes[lakes["name"].isin(["Tonlé Sap"])].clip(clip)
rivers = gpd.read_file(
    natural_earth(
        "ne_50m_rivers_lake_centerlines",
        "ne_50m_rivers_lake_centerlines.shp",
    ),
    bbox=BBOX,
)
rivers = rivers.clip(clip)


def rings_of(geom):
    """Return [[ [lon, lat], ... ], ...] outer rings + holes, simplified."""
    geom = geom.simplify(0.006, preserve_topology=True)
    polys = list(geom.geoms) if geom.geom_type == "MultiPolygon" else [geom]
    out = []
    for poly in polys:
        out.append([[round(x, 4), round(y, 4)] for x, y in poly.exterior.coords])
        for interior in poly.interiors:
            out.append([[round(x, 4), round(y, 4)] for x, y in interior.coords])
    return out


prov_payload = []
for _, row in provinces.iterrows():
    geom = row.geometry
    rep = geom.representative_point()
    prov_payload.append(
        {
            "name": row["ADM1_EN"],
            "rings": rings_of(geom),
            "label": [round(rep.x, 3), round(rep.y, 3)],
            "area": round(float(row["Shape_Area"]), 3),
        }
    )

outline = unary_union(provinces.geometry)
country = {
    "rings": rings_of(outline),
    "bounds": list(outline.bounds),
}

lake_out = []
for _, row in lakes.iterrows():
    lake_out.extend(rings_of(row.geometry))

river_lines = []
for _, row in rivers.iterrows():
    geom = row.geometry.simplify(0.003, preserve_topology=True)
    lines = list(geom.geoms) if geom.geom_type == "MultiLineString" else [geom]
    for line in lines:
        river_lines.append([[round(x, 4), round(y, 4)] for x, y in line.coords])

write(
    "geo.json",
    {
        "provinces": prov_payload,
        "country": country,
        "lakes": lake_out,
        "rivers": river_lines,
        "bounds": list(outline.bounds),
    },
)

print("done")
