import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Custom pultruded component",
    title: "Pultruded FRP Fan Blades and Small Rotor Blades, Made to Your Airfoil Drawing",
    description: "Hollow fiberglass airfoil sections for cooling tower fans, air-cooled heat exchangers and small wind turbine rotors, cut, drilled and weighed to drawing.",
    accent: "#0f8a83",
    chips: ["One section, root to tip", "Die to your drawing", "Cut, drilled, weighed"],
  });
}
