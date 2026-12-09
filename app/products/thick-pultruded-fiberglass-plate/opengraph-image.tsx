import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Thick Fiberglass Plate",
    title: "Solid Pultruded FRP Plate, 12.7 mm",
    description:
      "500 and 1,220 mm wide, lengths under 13 m, with ASTM D790 and D2344 reports for the 500 mm trial plate.",
    accent: "#0d7f79",
    chips: ["12.7 mm", "500 · 1,220 mm wide", "Test reports"],
  });
}
