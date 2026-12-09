/**
 * Photos the group took itself: FengDu production halls, product samples on
 * the line and the FRP access staircase in F1 Composite's Chongqing plant.
 * scripts/mark-owned-photos.mjs puts the "© f1composite.com" mark on each and
 * writes copyright metadata (XMP and EXIF) into the file.
 *
 * Only list a photo when the group owns it. Stock ("Illustrative photo"),
 * supplier, catalog and reference images stay off this list, as does any
 * photo whose labels disagree across pages until the owner confirms it.
 */

export const OWNED_PHOTO_DIR = "/images/f1-photos";

export const photoRights = {
  creator: "F1 Composite",
  credit: "F1 Composite",
  notice: "© Chongqing F1 Composites Co., Ltd. All rights reserved.",
  rightsUrl: "https://www.f1composite.com/terms#image-use",
  licensorUrl: "https://www.f1composite.com/contact?source=image-license&inquiry_type=general",
} as const;

export interface OwnedPhoto {
  /** File name under OWNED_PHOTO_DIR. */
  file: string;
  /** Former path; next.config.ts redirects it here. */
  from: string;
  label: "Production photo" | "Project photo";
  description: string;
}

export const ownedPhotos: OwnedPhoto[] = [
  { file: "f1-composite-pultrusion-hall-krauss-maffei-lines.webp", from: "/images/technology/f1-composite-pultrusion-hall-krauss-maffei-lines.webp", label: "Production photo", description: "Pultrusion lines in a FengDu production hall" },
  { file: "f1-composite-pultrusion-plant-floor.webp", from: "/images/technology/f1-composite-pultrusion-plant-floor.webp", label: "Production photo", description: "Finished pultruded profiles on inspection tables in a FengDu plant" },
  { file: "f1-composite-pultrusion-hall-krauss-maffei-rows.webp", from: "/images/technology/f1-composite-pultrusion-hall-krauss-maffei-rows.jpg", label: "Production photo", description: "Rows of KraussMaffei pultrusion lines, pullers and profile take-off tables in a FengDu production hall, seen from the mezzanine" },
  { file: "f1-composite-pultrusion-production-line-aerial.webp", from: "/images/technology/f1-composite-pultrusion-production-line-aerial.webp", label: "Production photo", description: "Parallel pultrusion lines in production at a FengDu plant" },
  { file: "frp-factory-access-staircase-hero.webp", from: "/images/case-studies/frp-factory-access-staircase-hero.webp", label: "Project photo", description: "FRP access staircase and platform in F1 Composite's Chongqing plant" },
  { file: "frp-factory-staircase-assembly-detail.webp", from: "/images/case-studies/frp-factory-staircase-assembly-detail.webp", label: "Project photo", description: "Bolted connection detail of the FRP access staircase in F1 Composite's Chongqing plant" },
  { file: "frp-factory-staircase-grating-treads.webp", from: "/images/case-studies/frp-factory-staircase-grating-treads.webp", label: "Project photo", description: "Grating treads of the FRP access staircase in F1 Composite's Chongqing plant" },
  { file: "frp-factory-staircase-platform-handrail.webp", from: "/images/case-studies/frp-factory-staircase-platform-handrail.webp", label: "Project photo", description: "Platform and handrail of the FRP access staircase in F1 Composite's Chongqing plant" },
  { file: "frp-factory-staircase-structural-view.webp", from: "/images/case-studies/frp-factory-staircase-structural-view.webp", label: "Project photo", description: "FRP I-beam stringers of the access staircase in F1 Composite's Chongqing plant" },
  { file: "pultruded-fiberglass-sheet-black-surface.webp", from: "/images/products/fiberglass-sheets/pultruded-fiberglass-sheet-black-surface.webp", label: "Production photo", description: "Pultruded fiberglass sheet surface during production" },
  { file: "pultruded-frp-sheet-formed-edge-sample.webp", from: "/images/products/fiberglass-sheets/pultruded-frp-sheet-formed-edge-sample.webp", label: "Production photo", description: "Thin-wall pultruded FRP sample with formed returns" },
  { file: "pultruded-frp-sunshade-plate-multilayer-fabric-e40.webp", from: "/images/products/facade-sunshade/pultruded-frp-sunshade-plate-multilayer-fabric-e40.webp", label: "Production photo", description: "Multi-layer fabric-reinforced E40 plate on the pultrusion line" },
  { file: "thick-pultruded-fiberglass-plate-surface.webp", from: "/images/products/thick-pultruded-fiberglass-plate/thick-pultruded-fiberglass-plate-surface.webp", label: "Production photo", description: "Pultruded 12.7 mm fiberglass plate surface, 500 mm wide trial panel" },
  { file: "thick-pultruded-fiberglass-plate-test-coupons.webp", from: "/images/products/thick-pultruded-fiberglass-plate/thick-pultruded-fiberglass-plate-test-coupons.webp", label: "Production photo", description: "Longitudinal and transverse test coupons cut from a pultruded 12.7 mm fiberglass plate" },
  { file: "thick-pultruded-fiberglass-plate-machined-hole-slot.webp", from: "/images/products/thick-pultruded-fiberglass-plate/thick-pultruded-fiberglass-plate-machined-hole-slot.webp", label: "Production photo", description: "Machined round hole and slot in a pultruded 12.7 mm fiberglass plate" },
  { file: "hollow-pultruded-fiberglass-plank-360x27-stack.webp", from: "/images/products/aquaculture-walkway-plank/hollow-pultruded-fiberglass-plank-360x27-stack.webp", label: "Production photo", description: "Stack of long hollow multi-cell pultruded fiberglass planks, 360 mm wide by 27 mm thick, with a grooved anti-slip face" },
  { file: "oyster-raft-fiberglass-walkway-grid-aerial.webp", from: "/images/products/aquaculture-walkway-plank/oyster-raft-fiberglass-walkway-grid-aerial.webp", label: "Project photo", description: "Aerial view of a large floating oyster raft built from fiberglass walkway members and blue drum floats" },
  { file: "oyster-raft-drum-floats-fiberglass-grid-aerial.webp", from: "/images/products/aquaculture-walkway-plank/oyster-raft-drum-floats-fiberglass-grid-aerial.webp", label: "Project photo", description: "Close aerial view of drum floats under a gridded fiberglass walkway on a culture raft" },
  { file: "oyster-raft-fiberglass-walkway-grid-perspective.webp", from: "/images/products/aquaculture-walkway-plank/oyster-raft-fiberglass-walkway-grid-perspective.webp", label: "Project photo", description: "Perspective view along a fiberglass walkway grid on drum floats beside a work boat" },
];

export const ownedPhotoPath = (photo: OwnedPhoto) => `${OWNED_PHOTO_DIR}/${photo.file}`;
