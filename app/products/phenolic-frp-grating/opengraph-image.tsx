import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "F1-GRID Fire-Smoke-Toxicity Guide",
    title: "Phenolic FRP Grating",
    description:
      "Compare phenolic resole grating with FR vinyl ester, polyester and steel across ASTM E84, E662, F3059, USCG L2, BS 476 and EN 45545-2.",
    accent: "#0d7f79",
    chips: ["ASTM F3059 / E84", "pH > 10 warning", "Custom-resin scope"],
  });
}
