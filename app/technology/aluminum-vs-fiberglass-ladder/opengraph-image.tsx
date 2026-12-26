import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Material & Safety Comparison",
    title: "Aluminum vs Fiberglass Ladder",
    description:
      "Compare ANSI A14.5 fiberglass and ANSI A14.2 aluminum ladders across OSHA 1926.1053(b)(12), 25 kV testing, weight, duty ratings and corrosion.",
    accent: "#0d7f79",
    chips: ["OSHA 1926.1053", "ANSI A14.5 vs A14.2", "Weight & corrosion"],
  });
}
