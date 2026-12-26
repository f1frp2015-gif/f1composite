import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Technical & Specification Guide",
    title: "Fiberglass Ballistic Panels",
    description:
      "UL 752 Levels 1–8 energy table, woven armor laminate vs pultruded sheet, no-spall criteria and complete-assembly specification checklist.",
    accent: "#0d7f79",
    chips: ["UL 752 L1–L8", "Weave vs pultrusion", "Educational guide"],
  });
}
