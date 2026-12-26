import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "F1-STRUX Closed Decking",
    title: "Fiberglass Planking",
    description:
      "Interlocking pultruded FRP planking compared with open grating, timber and metal boards, including thermal expansion and scaffold boundaries.",
    accent: "#0d7f79",
    chips: ["Closed / grooved", "12 deck profiles", "Expansion checked"],
  });
}
