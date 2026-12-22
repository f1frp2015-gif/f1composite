import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Bridge planning",
    title: "Prefabricated Pedestrian Bridges",
    description: "Materials, spans, loads and delivery compared.",
    accent: "#0f8a83",
    chips: ["Steel to FRP", "90 psf load"],
  });
}
