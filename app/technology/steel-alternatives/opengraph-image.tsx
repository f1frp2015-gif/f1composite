import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Structural Material Selection",
    title: "Steel Alternatives",
    description:
      "Compare 7 alternatives to S355 steel (FRP, 316SS, Corten, aluminum, timber, concrete, HDPE) on computed E/ρ, σ/ρ, corrosion, fire and LCC.",
    accent: "#0d7f79",
    chips: ["7 materials vs S355", "E/ρ & σ/ρ ratios", "When to keep steel"],
  });
}
