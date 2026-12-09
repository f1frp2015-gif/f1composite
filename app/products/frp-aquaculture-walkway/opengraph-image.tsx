import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Marine Fishery Walkway",
    title: "FRP Walkway Plank, 360 × 27 mm",
    description: "Hollow pultruded plank up to 16 m long for fish rafts and oyster rafts, with connection plates cut to order.",
    accent: "#0d7f79",
    chips: ["360 × 27 mm", "Up to 16 m", "Fish & oyster rafts"],
  });
}
