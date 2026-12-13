/**
 * Palettes for the interactive 3D room in the Visualization section.
 * Kept free of three.js imports so the swatch UI can render before WebGL loads.
 */
export const roomPalettes = [
  { id: "sable", name: "Sable", fabric: "Ivory Bouclé", sofa: "#ddd0bc", wall: "#efe9df", accent: "#b89b72", rug: "#d6c8b3" },
  { id: "olive", name: "Olive Grove", fabric: "Olive Velvet", sofa: "#6c7150", wall: "#e9e3d5", accent: "#b0703f", rug: "#cfc3ad" },
  { id: "terracotta", name: "Terracotta", fabric: "Rust Linen", sofa: "#b2643e", wall: "#f1e6d8", accent: "#3f4b3e", rug: "#e0d2bd" },
  { id: "noir", name: "Nuit", fabric: "Charcoal Wool", sofa: "#2f2f2c", wall: "#d9d2c6", accent: "#c4a477", rug: "#b9ab95" },
];

export const roomModes = [
  { id: "day", label: "Daylight" },
  { id: "evening", label: "Evening" },
];
