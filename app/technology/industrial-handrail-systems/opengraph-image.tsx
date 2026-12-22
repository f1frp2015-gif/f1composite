import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Handrail selection",
    title: "Industrial Handrail Systems Compared",
    description: "Steel, aluminum and FRP under the same guard load.",
    accent: "#0f8a83",
    chips: ["Same load", "OSHA 1910.29"],
  });
}
