import { loadFont as loadDMSans } from "@remotion/google-fonts/DMSans";
import { loadFont as loadManrope } from "@remotion/google-fonts/Manrope";

export const dmSans = loadDMSans("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
}).fontFamily;

export const manrope = loadManrope("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin"],
}).fontFamily;
