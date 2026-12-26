import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Modular Construction Guide",
    title: "Prefabricated FRP Structures",
    description:
      "Compare five prefab structure materials, four supply levels from stock lengths to turnkey EPC, flat-pack container limits and cold bolted assembly.",
    accent: "#0d7f79",
    chips: ["4 delivery levels", "No hot work", "Container limits"],
  });
}
