import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "FRP stairs",
    title: "FRP Stairs and Fiberglass Stair Systems, Bolted from Pultruded Parts",
    description: "Stair layouts by rise checked to OSHA, EN ISO 14122-3 and AS 1657, with channel or I-beam stringers, grating treads and handrails.",
    accent: "#0f8a83",
    chips: ["Layouts by rise", "No hot work", "Marked kit to drawing"],
  });
}
