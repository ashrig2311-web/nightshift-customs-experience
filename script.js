const products = [
  {
    id: "neon-heist-ps5",
    title: "Neon Heist",
    label: "Skin for PS5",
    badge: "Hero Drop",
    category: "ps5-skin",
    platform: "ps5",
    price: "$49",
    image: "./assets/product-renders/neon-heist-ps5.png",
    imageAlt: "Neon Heist PS5 skin package showing multi-angle console, controller, and wrap pieces",
    imagePosition: "68% 50%",
    applied360: "./assets/product-renders/applied-360/neon-heist-360.png",
    applied360Alt: "Neon Heist HD applied 360 board showing four installed PS5 and controller angles",
    description:
      "Choose this saturated coral-and-cyan wrap if you want your PS5 setup to read like a custom showpiece.",
    meta: ["Original PS5 fit", "Air-release vinyl", "Gloss pulse finish"],
    visualClass: "product-card__visual--ps5",
    accent: "rgba(255, 94, 149, 0.35)",
    swatches: ["#ff5e95", "#56e7ff", "#120d28"],
  },
  {
    id: "sunset-syndicate",
    title: "Sunset Syndicate",
    label: "Skin for PS5 Slim",
    badge: "Slim Fit",
    category: "ps5-skin",
    platform: "ps5-slim",
    price: "$47",
    image: "./assets/product-renders/sunset-syndicate-ps5-slim.png",
    imageAlt: "Sunset Syndicate PS5 Slim skin package with multi-angle console and controller views",
    imagePosition: "66% 50%",
    applied360: "./assets/product-renders/applied-360/sunset-syndicate-360.png",
    applied360Alt: "Sunset Syndicate HD applied 360 board showing four installed PS5 Slim and controller angles",
    description:
      "Choose this cleaner gradient fade if you want your PS5 Slim silhouette to glow under room LEDs without looking too busy.",
    meta: ["PS5 Slim fit", "Satin finish", "Low-bubble install"],
    visualClass: "product-card__visual--ps5",
    accent: "rgba(255, 147, 85, 0.34)",
    swatches: ["#ff9355", "#ff5e95", "#7d86ff"],
  },
  {
    id: "prism-wave-faceplates",
    title: "Prism Wave",
    label: "Faceplates for PS5",
    badge: "Statement Piece",
    category: "ps5-faceplate",
    platform: "ps5",
    price: "$69",
    image: "./assets/product-renders/prism-wave-faceplates.png",
    imageAlt: "Prism Wave PS5 faceplate package with full console, detail crops, and faceplate kit pieces",
    imagePosition: "64% 50%",
    applied360: "./assets/product-renders/applied-360/prism-wave-360.png",
    applied360Alt: "Prism Wave HD applied 360 board showing four installed PS5 faceplate angles",
    description:
      "Choose these snap-on PS5 faceplates if you want the console shell itself to become the centerpiece.",
    meta: ["Original PS5 faceplates", "Tool-free swap", "Gradient pearl coat"],
    visualClass: "product-card__visual--ps5-faceplate",
    accent: "rgba(86, 231, 255, 0.26)",
    swatches: ["#56e7ff", "#ffd4f1", "#ff9355"],
  },
  {
    id: "after-hours-faceplates",
    title: "After Hours",
    label: "Faceplates for PS5 Slim",
    badge: "Luxury Pick",
    category: "ps5-faceplate",
    platform: "ps5-slim",
    price: "$72",
    image: "./assets/product-renders/after-hours-faceplates.png",
    imageAlt: "After Hours PS5 Slim faceplate package with stealth dark finish and detail panels",
    imagePosition: "66% 50%",
    applied360: "./assets/product-renders/applied-360/after-hours-360.png",
    applied360Alt: "After Hours HD applied 360 board showing four installed PS5 Slim faceplate angles",
    description:
      "Choose these Slim faceplates if you want a darker chrome edge and restrained neon glow without borrowed branding.",
    meta: ["PS5 Slim faceplates", "Soft-touch texture", "Dark chrome edge"],
    visualClass: "product-card__visual--ps5-faceplate",
    accent: "rgba(199, 255, 99, 0.22)",
    swatches: ["#c7ff63", "#56e7ff", "#0d1020"],
  },
  {
    id: "midnight-run-seriesx",
    title: "Midnight Run",
    label: "Skin for Xbox Series X",
    badge: "Best Seller",
    category: "xbox-skin",
    platform: "xbox",
    price: "$45",
    image: "./assets/product-renders/midnight-run-seriesx.png",
    imageAlt: "Midnight Run Xbox Series X wrap package with tower, controller, and wrap sheet views",
    imagePosition: "64% 50%",
    applied360: "./assets/product-renders/applied-360/midnight-run-360.png",
    applied360Alt: "Midnight Run HD applied 360 board showing four installed Xbox Series X and controller angles",
    description:
      "Choose this cinematic blacked-out tower wrap if you want your Series X to feel monolithic.",
    meta: ["Series X fit", "Textured matte", "Clean edge coverage"],
    visualClass: "product-card__visual--xbox",
    accent: "rgba(86, 231, 255, 0.3)",
    swatches: ["#56e7ff", "#06080f", "#1f2742"],
  },
  {
    id: "pink-slip-seriesx",
    title: "Pink Slip",
    label: "Skin for Xbox Series X",
    badge: "High Contrast",
    category: "xbox-skin",
    platform: "xbox",
    price: "$46",
    image: "./assets/product-renders/pink-slip-seriesx.png",
    imageAlt: "Pink Slip Xbox Series X wrap package with multi-angle tower and controller views",
    imagePosition: "64% 50%",
    applied360: "./assets/product-renders/applied-360/pink-slip-360.png",
    applied360Alt: "Pink Slip HD applied 360 board showing four installed Xbox Series X and controller angles",
    description:
      "Go this route if you want the boldest shelf presence possible: black tower, pink streaks, and striping that pops in camera shots.",
    meta: ["Series X fit", "Performance-cut vinyl", "Camera-friendly contrast"],
    visualClass: "product-card__visual--xbox",
    accent: "rgba(255, 94, 149, 0.32)",
    swatches: ["#ff5e95", "#11131d", "#ff9355"],
  },
  {
    id: "coral-pulse-controller",
    title: "Coral Pulse",
    label: "Controller Wrap for PS5",
    badge: "Add-On",
    category: "controller",
    platform: "ps5",
    price: "$19",
    image: "./assets/product-renders/coral-pulse-controller.png",
    imageAlt: "Coral Pulse PS5 controller wrap package with front, rear, and detail controller views",
    imagePosition: "46% 52%",
    applied360: "./assets/product-renders/applied-360/coral-pulse-360.png",
    applied360Alt: "Coral Pulse HD applied 360 board showing four installed controller angles",
    description:
      "Choose this quick controller upgrade if you want the whole console bundle to feel finished without a big spend.",
    meta: ["PS5 controller fit", "Grip-safe cutouts", "Fast install"],
    visualClass: "product-card__visual--controller",
    accent: "rgba(255, 147, 85, 0.3)",
    swatches: ["#ff9355", "#ff5e95", "#f7f8ff"],
  },
  {
    id: "cyan-grid-controller",
    title: "Cyan Grid",
    label: "Controller Wrap for Xbox",
    badge: "Squad Pick",
    category: "controller",
    platform: "xbox",
    price: "$18",
    image: "./assets/product-renders/cyan-grid-controller.png",
    imageAlt: "Cyan Grid Xbox controller wrap package with supporting console and detail views",
    imagePosition: "44% 50%",
    applied360: "./assets/product-renders/applied-360/cyan-grid-360.png",
    applied360Alt: "Cyan Grid HD applied 360 board showing four installed Xbox controller angles",
    description:
      "Choose this precise controller wrap if you want the same neon-night energy in your hands without extra visual noise.",
    meta: ["Xbox controller fit", "Micro-texture surface", "Edge-aligned cut"],
    visualClass: "product-card__visual--controller",
    accent: "rgba(86, 231, 255, 0.32)",
    swatches: ["#56e7ff", "#0f1322", "#c7ff63"],
  },
  {
    id: "chrome-coast-bundle",
    title: "Chrome Coast",
    label: "Bundle for PS5",
    badge: "Bundle Favorite",
    category: "ps5-skin",
    platform: "ps5",
    price: "$83",
    image: "./assets/product-renders/chrome-coast-bundle.png",
    imageAlt: "Chrome Coast PS5 combo set with console, controller, and coordinated wrap kit views",
    imagePosition: "62% 50%",
    applied360: "./assets/product-renders/applied-360/chrome-coast-360.png",
    applied360Alt: "Chrome Coast HD applied 360 board showing four installed PS5 bundle angles",
    description:
      "Choose this coordinated PS5 skin and controller pairing if you want your setup to feel curated, not pieced together.",
    meta: ["PS5 + controller match", "Coordinated palette", "High-impact photos"],
    visualClass: "product-card__visual--ps5",
    accent: "rgba(199, 255, 99, 0.26)",
    swatches: ["#c7ff63", "#56e7ff", "#ff5e95"],
  },
  {
    id: "blackout-district",
    title: "Blackout District",
    label: "Series X Elite Wrap",
    badge: "Stealth Choice",
    category: "xbox-skin",
    platform: "xbox",
    price: "$48",
    image: "./assets/product-renders/blackout-district-seriesx.png",
    imageAlt: "Blackout District Xbox Series X elite wrap package with tower, controller, and detail views",
    imagePosition: "62% 50%",
    applied360: "./assets/product-renders/applied-360/blackout-district-360.png",
    applied360Alt: "Blackout District HD applied 360 board showing four installed Xbox Series X and controller angles",
    description:
      "Choose this if you want something minimal on first glance and expensive on second glance, with a Series X that looks custom-built.",
    meta: ["Series X fit", "Low-sheen black", "Subtle geometry"],
    visualClass: "product-card__visual--xbox",
    accent: "rgba(199, 255, 99, 0.18)",
    swatches: ["#c7ff63", "#0a0d16", "#2c3654"],
  },
];

const bundleMatrix = {
  ps5: {
    flashy: {
      label: "PS5 Flashy Bundle",
      title: "Neon Heist + Coral Pulse",
      description:
        "Choose this if you want the loudest PS5 silhouette possible with matching controller energy.",
      items: ["PS5 full skin", "PS5 controller accent wrap", "Gloss install kit"],
      price: "$64",
      accent: "rgba(255, 94, 149, 0.24)",
      secondary: "rgba(86, 231, 255, 0.18)",
      image: "./assets/product-renders/neon-heist-ps5.png",
      imageAlt: "Neon Heist PS5 bundle package with applied console skin and matching controller",
    },
    stealth: {
      label: "PS5 Stealth Bundle",
      title: "Chrome Coast in dark mode",
      description:
        "Choose this if you want your shelf setup to feel expensive, clean, and quietly dangerous instead of bright.",
      items: ["Muted PS5 skin", "Shadow controller wrap", "Matte edge seals"],
      price: "$67",
      accent: "rgba(86, 231, 255, 0.18)",
      secondary: "rgba(12, 15, 26, 0.45)",
      image: "./assets/product-renders/chrome-coast-bundle.png",
      imageAlt: "Chrome Coast PS5 bundle package with coordinated console and controller wraps",
    },
    luxury: {
      label: "PS5 Luxury Bundle",
      title: "Prism Wave + Chrome Coast",
      description:
        "Pick this premium route if you want faceplates for silhouette impact, skin accents for detail, and a collector-grade finish.",
      items: ["PS5 faceplates", "Accent vinyl kit", "Microfiber prep cloth"],
      price: "$96",
      accent: "rgba(255, 147, 85, 0.24)",
      secondary: "rgba(255, 255, 255, 0.08)",
      image: "./assets/product-renders/prism-wave-faceplates.png",
      imageAlt: "Prism Wave luxury PS5 faceplate package with console and controller accents",
    },
  },
  "ps5-slim": {
    flashy: {
      label: "PS5 Slim Flashy Bundle",
      title: "Sunset Syndicate Slim Kit",
      description:
        "Keep your Slim sleek while still getting the hot-pink sunset energy that makes a premium neon drop feel worth it.",
      items: ["PS5 Slim skin", "Slim trim decals", "Gloss install card"],
      price: "$58",
      accent: "rgba(255, 147, 85, 0.28)",
      secondary: "rgba(255, 94, 149, 0.16)",
      image: "./assets/product-renders/sunset-syndicate-ps5-slim.png",
      imageAlt: "Sunset Syndicate PS5 Slim bundle package with applied wrap and controller",
    },
    stealth: {
      label: "PS5 Slim Stealth Bundle",
      title: "After Hours Slim Edition",
      description:
        "Choose this if you want dark chrome edges and a muted neon undertone for a more mature, low-noise gaming room.",
      items: ["Slim faceplates", "Controller accent strip", "Matte finish kit"],
      price: "$84",
      accent: "rgba(199, 255, 99, 0.18)",
      secondary: "rgba(86, 231, 255, 0.14)",
      image: "./assets/product-renders/after-hours-faceplates.png",
      imageAlt: "After Hours PS5 Slim faceplate bundle package with stealth console details",
    },
    luxury: {
      label: "PS5 Slim Luxury Bundle",
      title: "After Hours + Pearl Detail",
      description:
        "Choose this if you want high-end materials and restrained contrast that still feel premium without screaming for attention.",
      items: ["Slim faceplates", "Pearl side accents", "Soft-touch top strip"],
      price: "$91",
      accent: "rgba(255, 255, 255, 0.14)",
      secondary: "rgba(255, 147, 85, 0.16)",
      image: "./assets/product-renders/after-hours-faceplates.png",
      imageAlt: "After Hours PS5 Slim luxury package with premium faceplate kit",
    },
  },
  xbox: {
    flashy: {
      label: "Series X Flashy Bundle",
      title: "Pink Slip + Cyan Grid",
      description:
        "Choose this high-contrast set if you want your Xbox tower to dominate the shelf and the controller to echo the same color story.",
      items: ["Series X wrap", "Xbox controller wrap", "Precision edge squeegee"],
      price: "$61",
      accent: "rgba(255, 94, 149, 0.24)",
      secondary: "rgba(86, 231, 255, 0.18)",
      image: "./assets/product-renders/pink-slip-seriesx.png",
      imageAlt: "Pink Slip Series X bundle package with bold tower and controller wrap views",
    },
    stealth: {
      label: "Series X Stealth Bundle",
      title: "Blackout District",
      description:
        "Choose this if you want minimal geometry, low-sheen black, and a subtle green-cyan lift that feels serious and custom.",
      items: ["Series X elite wrap", "Dark controller accents", "Matte install kit"],
      price: "$59",
      accent: "rgba(199, 255, 99, 0.18)",
      secondary: "rgba(10, 13, 22, 0.4)",
      image: "./assets/product-renders/blackout-district-seriesx.png",
      imageAlt: "Blackout District stealth Series X bundle package with elite wrap kit",
    },
    luxury: {
      label: "Series X Luxury Bundle",
      title: "Midnight Run Collector Set",
      description:
        "Choose this if you want the cleanest premium Xbox direction: dark tower, elegant edge glow, and no wasted visual clutter.",
      items: ["Midnight Run wrap", "Collector controller trim", "Dust-free prep kit"],
      price: "$65",
      accent: "rgba(86, 231, 255, 0.22)",
      secondary: "rgba(255, 255, 255, 0.08)",
      image: "./assets/product-renders/midnight-run-seriesx.png",
      imageAlt: "Midnight Run luxury Series X bundle package with applied wrap and controller",
    },
  },
};

const templateTypes = [
  {
    id: "ps5-skin",
    label: "Original PS5 Skin",
    shortLabel: "PS5 Skin",
    fit: "Original PS5",
    model: "original",
    surface: "skin",
    coverage: "Full shell wrap",
  },
  {
    id: "ps5-faceplate",
    label: "Original PS5 Faceplates",
    shortLabel: "PS5 Faceplates",
    fit: "Original PS5",
    model: "original",
    surface: "faceplate",
    coverage: "Faceplate swap kit",
  },
  {
    id: "ps5-slim-skin",
    label: "PS5 Slim Skin",
    shortLabel: "Slim Skin",
    fit: "PS5 Slim",
    model: "slim",
    surface: "skin",
    coverage: "Slim shell wrap",
  },
  {
    id: "ps5-slim-faceplate",
    label: "PS5 Slim Faceplates",
    shortLabel: "Slim Faceplates",
    fit: "PS5 Slim",
    model: "slim",
    surface: "faceplate",
    coverage: "Slim faceplate swap",
  },
];

const templatePresets = [
  {
    id: "neon-heist-ps5",
    type: "ps5-skin",
    title: "Neon Heist",
    badge: "Hero Drop",
    image: "./assets/product-renders/neon-heist-ps5.png",
    imageAlt: "Neon Heist preset thumbnail for PS5 skin template",
    base: "#120d28",
    accent: "#ff5e95",
    secondary: "#56e7ff",
    pattern: "circuit",
    finish: "gloss",
    glow: 84,
    controller: "match",
    summary:
      "Choose this if you want your setup to feel vivid, electric, and instantly camera-ready.",
  },
  {
    id: "chrome-coast-bundle",
    type: "ps5-skin",
    title: "Chrome Coast",
    badge: "Bundle Favorite",
    image: "./assets/product-renders/chrome-coast-bundle.png",
    imageAlt: "Chrome Coast preset thumbnail for PS5 skin template",
    base: "#0f1322",
    accent: "#c7ff63",
    secondary: "#56e7ff",
    pattern: "gradient",
    finish: "satin",
    glow: 68,
    controller: "split",
    summary:
      "Choose this if you want your setup to feel curated, cool-toned, and quietly expensive.",
  },
  {
    id: "prism-wave-faceplates",
    type: "ps5-faceplate",
    title: "Prism Wave",
    badge: "Statement Piece",
    image: "./assets/product-renders/prism-wave-faceplates.png",
    imageAlt: "Prism Wave preset thumbnail for PS5 faceplate template",
    base: "#101424",
    accent: "#ffd4f1",
    secondary: "#56e7ff",
    pattern: "pearl",
    finish: "satin",
    glow: 72,
    controller: "minimal",
    summary:
      "Choose this if you want your plates to carry the drama while the rest of the setup stays polished.",
  },
  {
    id: "sunset-syndicate",
    type: "ps5-slim-skin",
    title: "Sunset Syndicate",
    badge: "Slim Fit",
    image: "./assets/product-renders/sunset-syndicate-ps5-slim.png",
    imageAlt: "Sunset Syndicate preset thumbnail for PS5 Slim skin template",
    base: "#241124",
    accent: "#ff9355",
    secondary: "#ff5e95",
    pattern: "gradient",
    finish: "gloss",
    glow: 78,
    controller: "match",
    summary:
      "Choose this if you want your Slim setup to look warmer, louder, and perfect under LED lighting.",
  },
  {
    id: "after-hours-faceplates",
    type: "ps5-slim-faceplate",
    title: "After Hours",
    badge: "Luxury Pick",
    image: "./assets/product-renders/after-hours-faceplates.png",
    imageAlt: "After Hours preset thumbnail for PS5 Slim faceplate template",
    base: "#0d1020",
    accent: "#c7ff63",
    secondary: "#56e7ff",
    pattern: "shadow-grid",
    finish: "soft-touch",
    glow: 58,
    controller: "minimal",
    summary:
      "Choose this if you want your Slim setup to stay dark, premium, and controlled instead of flashy.",
  },
];

const templateToneOptions = {
  base: [
    { label: "Midnight Ink", value: "#120d28" },
    { label: "Carbon Navy", value: "#0f1322" },
    { label: "Sunset Smoke", value: "#241124" },
    { label: "Shadow Glass", value: "#0d1020" },
    { label: "Obsidian", value: "#05070d" },
  ],
  accent: [
    { label: "Voltage Pink", value: "#ff5e95" },
    { label: "Heat Coral", value: "#ff9355" },
    { label: "Pearl Bloom", value: "#ffd4f1" },
    { label: "Acid Lime", value: "#c7ff63" },
    { label: "Ice White", value: "#f7f8ff" },
  ],
  secondary: [
    { label: "Signal Cyan", value: "#56e7ff" },
    { label: "Laser Blue", value: "#6193ff" },
    { label: "Hot Pink", value: "#ff5e95" },
    { label: "Soft Pearl", value: "#ffd4f1" },
    { label: "Lime Lift", value: "#c7ff63" },
  ],
};

const templatePatternOptions = [
  { id: "circuit", label: "Circuit Trace" },
  { id: "gradient", label: "Gradient Fade" },
  { id: "pearl", label: "Pearl Flow" },
  { id: "shadow-grid", label: "Shadow Grid" },
];

const templateFinishOptions = [
  { id: "gloss", label: "Gloss" },
  { id: "satin", label: "Satin" },
  { id: "soft-touch", label: "Soft-Touch" },
];

const templateControllerOptions = [
  { id: "match", label: "Match" },
  { id: "split", label: "Split-Tone" },
  { id: "minimal", label: "Console-First" },
];

const productGrid = document.getElementById("product-grid");
const filterButtons = document.querySelectorAll("[data-filter]");
const platformToggle = document.getElementById("platform-toggle");
const moodToggle = document.getElementById("mood-toggle");
const bundleCard = document.getElementById("bundle-card");
const revealNodes = document.querySelectorAll("[data-reveal]");
const tickerTrack = document.querySelector(".ticker-track");
const hero = document.querySelector(".hero");
const heroStage = document.querySelector(".hero-stage");
const heroPanel = document.querySelector(".hero-stage__panel");
const cursorShell = document.querySelector(".cursor-shell");
const cursorLabel = document.querySelector(".cursor-label");
const pointerLens = document.querySelector(".pointer-lens");
const signalCanvas = document.getElementById("signal-canvas");
const introOverlay = document.getElementById("intro-overlay");
const siteHeader = document.querySelector(".site-header");
const toneSections = document.querySelectorAll("[data-tone]");
const productModal = document.getElementById("product-modal");
const productModalBackdrop = document.getElementById("product-modal-backdrop");
const productModalClose = document.getElementById("product-modal-close");
const productModalImage = document.getElementById("product-modal-image");
const productModalLabel = document.getElementById("product-modal-label");
const productModalTitle = document.getElementById("product-modal-title");
const productModalViewLabel = document.getElementById("product-modal-view-label");
const productModalDescription = document.getElementById("product-modal-description");
const productModalThumbs = document.getElementById("product-modal-thumbs");
const productModalPrev = document.getElementById("product-modal-prev");
const productModalNext = document.getElementById("product-modal-next");
const templateTypeToggle = document.getElementById("template-type-toggle");
const templateModeToggle = document.getElementById("template-mode-toggle");
const templatePresetList = document.getElementById("template-preset-list");
const templateBaseSwatches = document.getElementById("template-base-swatches");
const templateAccentSwatches = document.getElementById("template-accent-swatches");
const templateSecondarySwatches = document.getElementById("template-secondary-swatches");
const templatePatternGrid = document.getElementById("template-pattern-grid");
const templateFinishGrid = document.getElementById("template-finish-grid");
const templateControllerGrid = document.getElementById("template-controller-grid");
const templateGlowRange = document.getElementById("template-glow-range");
const templateGlowValue = document.getElementById("template-glow-value");
const templatePreviewCard = document.getElementById("template-preview-card");
const templatePreviewStage = document.getElementById("template-preview-stage");
const templatePreviewKicker = document.getElementById("template-preview-kicker");
const templatePreviewTitle = document.getElementById("template-preview-title");
const templatePreviewCopy = document.getElementById("template-preview-copy");
const templateSummaryMeta = document.getElementById("template-summary-meta");
const templateSummaryMode = document.getElementById("template-summary-mode");
const templateCutlist = document.getElementById("template-cutlist");
const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

const bundleState = {
  platform: "ps5",
  mood: "flashy",
};

const defaultTemplatePreset = templatePresets[0];

const templateState = {
  type: defaultTemplatePreset.type,
  mode: "preset",
  presetId: defaultTemplatePreset.id,
  base: defaultTemplatePreset.base,
  accent: defaultTemplatePreset.accent,
  secondary: defaultTemplatePreset.secondary,
  pattern: defaultTemplatePreset.pattern,
  finish: defaultTemplatePreset.finish,
  glow: defaultTemplatePreset.glow,
  controller: defaultTemplatePreset.controller,
};

const cursorState = {
  targetX: window.innerWidth * 0.5,
  targetY: window.innerHeight * 0.3,
  currentX: window.innerWidth * 0.5,
  currentY: window.innerHeight * 0.3,
  lensX: window.innerWidth * 0.5,
  lensY: window.innerHeight * 0.3,
  seeded: false,
};

const signalState = {
  ctx: null,
  width: 0,
  height: 0,
  dpr: 1,
  nodes: [],
  rafId: 0,
};

const modalState = {
  productId: null,
  viewIndex: 0,
};

const productLookup = new Map(products.map((product) => [product.id, product]));

function getProductGallery(product) {
  return [
    {
      label: "HD Applied 360",
      src: product.applied360,
      alt: product.applied360Alt,
    },
    {
      label: "Package Overview",
      src: product.image,
      alt: product.imageAlt,
    },
  ];
}

function hexToRgba(hex, alpha) {
  const normalized = hex.replace("#", "");
  const expanded =
    normalized.length === 3
      ? normalized
          .split("")
          .map((char) => `${char}${char}`)
          .join("")
      : normalized;

  const value = Number.parseInt(expanded, 16);
  const red = (value >> 16) & 255;
  const green = (value >> 8) & 255;
  const blue = value & 255;

  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function getTemplateType(typeId) {
  return templateTypes.find((type) => type.id === typeId);
}

function getTemplatePreset(presetId) {
  return templatePresets.find((preset) => preset.id === presetId);
}

function getTemplatePresetsByType(typeId) {
  return templatePresets.filter((preset) => preset.type === typeId);
}

function getTemplateOptionLabel(options, id) {
  return options.find((option) => option.id === id)?.label || "";
}

function getTemplateTypeIdForProduct(product) {
  if (product.category === "ps5-skin" && product.platform === "ps5") {
    return "ps5-skin";
  }

  if (product.category === "ps5-skin" && product.platform === "ps5-slim") {
    return "ps5-slim-skin";
  }

  if (product.category === "ps5-faceplate" && product.platform === "ps5") {
    return "ps5-faceplate";
  }

  if (product.category === "ps5-faceplate" && product.platform === "ps5-slim") {
    return "ps5-slim-faceplate";
  }

  return null;
}

function getTemplateCutPieces(type, controllerModeLabel, finishLabel) {
  const controllerPiece =
    controllerModeLabel === "Console-First"
      ? "Low-key controller accent"
      : `${controllerModeLabel} controller wrap`;

  if (type.surface === "faceplate") {
    return [type.coverage, "Tool-free plate swap", controllerPiece, `${finishLabel} finish`];
  }

  return [type.coverage, "Edge-aligned shell cuts", controllerPiece, `${finishLabel} finish`];
}

function applyTemplatePreset(presetId, { setMode = true, render = true } = {}) {
  const preset = getTemplatePreset(presetId);

  if (!preset) {
    return;
  }

  templateState.type = preset.type;
  templateState.presetId = preset.id;
  templateState.base = preset.base;
  templateState.accent = preset.accent;
  templateState.secondary = preset.secondary;
  templateState.pattern = preset.pattern;
  templateState.finish = preset.finish;
  templateState.glow = preset.glow;
  templateState.controller = preset.controller;

  if (setMode) {
    templateState.mode = "preset";
  }

  if (render) {
    renderTemplateLab();
  }
}

function setTemplateType(typeId) {
  const presets = getTemplatePresetsByType(typeId);

  if (!presets.length) {
    return;
  }

  const mode = templateState.mode;
  const nextPreset = presets.find((preset) => preset.id === templateState.presetId) || presets[0];

  applyTemplatePreset(nextPreset.id, { setMode: false, render: false });
  templateState.mode = mode;
  renderTemplateLab();
}

function setTemplateTone(toneKey, toneValue) {
  templateState[toneKey] = toneValue;
  templateState.mode = "custom";
  renderTemplateLab();
}

function renderTemplateSwatches(container, toneKey, options, activeValue) {
  if (!container) {
    return;
  }

  container.innerHTML = options
    .map(
      (option) => `
        <button
          class="template-swatch-button magnetic-target ${option.value === activeValue ? "is-active" : ""}"
          type="button"
          data-template-tone="${toneKey}"
          data-tone-value="${option.value}"
          data-cursor-text="Tone"
        >
          <span class="template-swatch-button__dot" style="--swatch:${option.value}"></span>
          <span>${option.label}</span>
        </button>
      `
    )
    .join("");
}

function renderTemplateChoiceButtons(container, items, activeId, dataAttribute, cursorText = "Tune") {
  if (!container) {
    return;
  }

  container.innerHTML = items
    .map(
      (item) => `
        <button
          class="template-choice magnetic-target ${item.id === activeId ? "is-active" : ""}"
          type="button"
          ${dataAttribute}="${item.id}"
          data-cursor-text="${cursorText}"
        >
          ${item.label}
        </button>
      `
    )
    .join("");
}

function renderTemplateLab() {
  if (
    !templateTypeToggle ||
    !templateModeToggle ||
    !templatePresetList ||
    !templatePreviewStage ||
    !templatePreviewCard ||
    !templatePreviewKicker ||
    !templatePreviewTitle ||
    !templatePreviewCopy ||
    !templateSummaryMeta ||
    !templateSummaryMode ||
    !templateCutlist
  ) {
    return;
  }

  const type = getTemplateType(templateState.type);
  const preset = getTemplatePreset(templateState.presetId);
  const patternLabel = getTemplateOptionLabel(templatePatternOptions, templateState.pattern);
  const finishLabel = getTemplateOptionLabel(templateFinishOptions, templateState.finish);
  const controllerLabel = getTemplateOptionLabel(templateControllerOptions, templateState.controller);
  const isPresetMode = templateState.mode === "preset";

  templateTypeToggle.innerHTML = templateTypes
    .map(
      (item) => `
        <button
          class="toggle-pill magnetic-target ${item.id === templateState.type ? "is-active" : ""}"
          type="button"
          data-template-type="${item.id}"
          data-cursor-text="Tune"
        >
          ${item.label}
        </button>
      `
    )
    .join("");

  templateModeToggle.innerHTML = `
    <button
      class="toggle-pill magnetic-target ${isPresetMode ? "is-active" : ""}"
      type="button"
      data-template-mode="preset"
      data-cursor-text="Mode"
    >
      Use Presets
    </button>
    <button
      class="toggle-pill magnetic-target ${!isPresetMode ? "is-active" : ""}"
      type="button"
      data-template-mode="custom"
      data-cursor-text="Mode"
    >
      Build Custom
    </button>
  `;

  templatePresetList.innerHTML = getTemplatePresetsByType(templateState.type)
    .map(
      (item) => `
        <button
          class="template-preset magnetic-target ${item.id === templateState.presetId ? "is-active" : ""}"
          type="button"
          data-template-preset="${item.id}"
          data-cursor-text="Preset"
        >
          <img src="${item.image}" alt="${item.imageAlt}" />
          <span class="template-preset__copy">
            <strong>${item.title}</strong>
            <small>${item.badge}</small>
          </span>
        </button>
      `
    )
    .join("");

  renderTemplateSwatches(
    templateBaseSwatches,
    "base",
    templateToneOptions.base,
    templateState.base
  );
  renderTemplateSwatches(
    templateAccentSwatches,
    "accent",
    templateToneOptions.accent,
    templateState.accent
  );
  renderTemplateSwatches(
    templateSecondarySwatches,
    "secondary",
    templateToneOptions.secondary,
    templateState.secondary
  );

  renderTemplateChoiceButtons(
    templatePatternGrid,
    templatePatternOptions,
    templateState.pattern,
    "data-template-pattern"
  );
  renderTemplateChoiceButtons(
    templateFinishGrid,
    templateFinishOptions,
    templateState.finish,
    "data-template-finish"
  );
  renderTemplateChoiceButtons(
    templateControllerGrid,
    templateControllerOptions,
    templateState.controller,
    "data-template-controller"
  );

  if (templateGlowRange instanceof HTMLInputElement) {
    templateGlowRange.value = String(templateState.glow);
  }

  if (templateGlowValue) {
    templateGlowValue.textContent = `${templateState.glow}%`;
  }

  templatePreviewStage.dataset.model = type?.model || "original";
  templatePreviewStage.dataset.surface = type?.surface || "skin";
  templatePreviewStage.dataset.pattern = templateState.pattern;
  templatePreviewStage.dataset.finish = templateState.finish;
  templatePreviewStage.dataset.controller = templateState.controller;
  templatePreviewStage.style.setProperty("--template-base", templateState.base);
  templatePreviewStage.style.setProperty("--template-accent", templateState.accent);
  templatePreviewStage.style.setProperty("--template-secondary", templateState.secondary);
  templatePreviewStage.style.setProperty(
    "--template-accent-glow",
    hexToRgba(templateState.accent, Math.max(0.22, templateState.glow / 190))
  );
  templatePreviewStage.style.setProperty(
    "--template-secondary-glow",
    hexToRgba(templateState.secondary, Math.max(0.16, templateState.glow / 220))
  );
  templatePreviewStage.style.setProperty(
    "--template-shell-edge",
    type?.surface === "faceplate"
      ? hexToRgba(templateState.accent, 0.34)
      : "rgba(255, 255, 255, 0.14)"
  );

  templatePreviewCard.style.setProperty(
    "--template-panel-accent",
    hexToRgba(templateState.accent, 0.14)
  );
  templatePreviewCard.style.setProperty(
    "--template-panel-secondary",
    hexToRgba(templateState.secondary, 0.12)
  );

  templatePreviewKicker.textContent = isPresetMode
    ? `${type?.fit || "PlayStation"} preset starting point`
    : `${type?.fit || "PlayStation"} custom build`;
  templatePreviewTitle.textContent =
    isPresetMode && preset ? `${preset.title} Preset` : `${type?.shortLabel || "PlayStation"} Custom Template`;
  templatePreviewCopy.textContent =
    isPresetMode && preset
      ? preset.summary
      : `Tune the ${type?.surface === "faceplate" ? "faceplate" : "wrap"} palette, finish, and controller sync until it feels right for your room, your LEDs, and your shelf shots.`;

  templateSummaryMeta.innerHTML = [
    type?.fit,
    type?.coverage,
    patternLabel,
    `${finishLabel} finish`,
    controllerLabel,
  ]
    .filter(Boolean)
    .map((item) => `<span>${item}</span>`)
    .join("");

  templateSummaryMode.textContent = isPresetMode ? "Use preset" : "Build custom";
  templateCutlist.innerHTML = getTemplateCutPieces(type, controllerLabel, finishLabel)
    .map((item) => `<span>${item}</span>`)
    .join("");

  registerMotionTargets();
}

function focusTemplateLab({ presetId = "", typeId = "" } = {}) {
  if (presetId && getTemplatePreset(presetId)) {
    applyTemplatePreset(presetId);
  } else if (typeId) {
    setTemplateType(typeId);
  }

  document.getElementById("template-lab")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function setupTemplateLab() {
  if (
    !templateTypeToggle ||
    !templateModeToggle ||
    !templatePresetList ||
    !templatePatternGrid ||
    !templateFinishGrid ||
    !templateControllerGrid ||
    !(templateGlowRange instanceof HTMLInputElement)
  ) {
    return;
  }

  templateTypeToggle.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const button = target.closest("[data-template-type]");

    if (!(button instanceof HTMLElement)) {
      return;
    }

    setTemplateType(button.dataset.templateType || templateState.type);
  });

  templateModeToggle.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const button = target.closest("[data-template-mode]");

    if (!(button instanceof HTMLElement)) {
      return;
    }

    const nextMode = button.dataset.templateMode;

    if (nextMode === "preset") {
      applyTemplatePreset(templateState.presetId);
      return;
    }

    templateState.mode = "custom";
    renderTemplateLab();
  });

  templatePresetList.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const button = target.closest("[data-template-preset]");

    if (!(button instanceof HTMLElement)) {
      return;
    }

    applyTemplatePreset(button.dataset.templatePreset || templateState.presetId);
  });

  [templateBaseSwatches, templateAccentSwatches, templateSecondarySwatches].forEach((container) => {
    container?.addEventListener("click", (event) => {
      const target = event.target;

      if (!(target instanceof HTMLElement)) {
        return;
      }

      const button = target.closest("[data-template-tone]");

      if (!(button instanceof HTMLElement)) {
        return;
      }

      const toneKey = button.dataset.templateTone;
      const toneValue = button.dataset.toneValue;

      if (!toneKey || !toneValue) {
        return;
      }

      setTemplateTone(toneKey, toneValue);
    });
  });

  templatePatternGrid.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const button = target.closest("[data-template-pattern]");

    if (!(button instanceof HTMLElement)) {
      return;
    }

    templateState.pattern = button.dataset.templatePattern || templateState.pattern;
    templateState.mode = "custom";
    renderTemplateLab();
  });

  templateFinishGrid.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const button = target.closest("[data-template-finish]");

    if (!(button instanceof HTMLElement)) {
      return;
    }

    templateState.finish = button.dataset.templateFinish || templateState.finish;
    templateState.mode = "custom";
    renderTemplateLab();
  });

  templateControllerGrid.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const button = target.closest("[data-template-controller]");

    if (!(button instanceof HTMLElement)) {
      return;
    }

    templateState.controller = button.dataset.templateController || templateState.controller;
    templateState.mode = "custom";
    renderTemplateLab();
  });

  templateGlowRange.addEventListener("input", () => {
    templateState.glow = Number(templateGlowRange.value);
    templateState.mode = "custom";
    renderTemplateLab();
  });
}

function createSignalNodes() {
  if (!signalCanvas) {
    return;
  }

  const count = Math.max(16, Math.min(30, Math.round(window.innerWidth / 58)));
  signalState.nodes = Array.from({ length: count }, (_, index) => ({
    x: Math.random() * signalState.width,
    y: Math.random() * signalState.height,
    vx: (Math.random() - 0.5) * 0.34,
    vy: (Math.random() - 0.5) * 0.3,
    radius: 0.8 + Math.random() * 2.2,
    pulse: Math.random() * Math.PI * 2,
    anchorX: (index / count) * signalState.width,
  }));
}

function resizeSignalCanvas() {
  if (!signalCanvas) {
    return;
  }

  signalState.dpr = Math.min(window.devicePixelRatio || 1, 2);
  signalState.width = window.innerWidth;
  signalState.height = window.innerHeight;
  signalCanvas.width = Math.round(signalState.width * signalState.dpr);
  signalCanvas.height = Math.round(signalState.height * signalState.dpr);
  signalCanvas.style.width = `${signalState.width}px`;
  signalCanvas.style.height = `${signalState.height}px`;
  signalState.ctx = signalCanvas.getContext("2d");

  if (signalState.ctx) {
    signalState.ctx.setTransform(signalState.dpr, 0, 0, signalState.dpr, 0, 0);
  }

  createSignalNodes();
}

function drawSignalField() {
  if (!signalCanvas || !signalState.ctx) {
    return;
  }

  const ctx = signalState.ctx;
  const width = signalState.width;
  const height = signalState.height;
  const pointerX = cursorState.seeded ? cursorState.targetX : width * 0.72;
  const pointerY = cursorState.seeded ? cursorState.targetY : height * 0.24;
  const scrollPhase = window.scrollY * 0.0018;

  ctx.clearRect(0, 0, width, height);

  const backdrop = ctx.createRadialGradient(pointerX, pointerY, 0, pointerX, pointerY, width * 0.32);
  backdrop.addColorStop(0, "rgba(86, 231, 255, 0.08)");
  backdrop.addColorStop(0.42, "rgba(255, 94, 149, 0.035)");
  backdrop.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = backdrop;
  ctx.fillRect(0, 0, width, height);

  signalState.nodes.forEach((node, index) => {
    const waveX = Math.sin(scrollPhase + node.pulse + index * 0.18) * 0.32;
    const waveY = Math.cos(scrollPhase * 0.8 + node.pulse + index * 0.14) * 0.24;
    node.x += node.vx + waveX;
    node.y += node.vy + waveY;

    if (node.x < -20) {
      node.x = width + 20;
    } else if (node.x > width + 20) {
      node.x = -20;
    }

    if (node.y < -20) {
      node.y = height + 20;
    } else if (node.y > height + 20) {
      node.y = -20;
    }
  });

  for (let i = 0; i < signalState.nodes.length; i += 1) {
    const nodeA = signalState.nodes[i];

    for (let j = i + 1; j < signalState.nodes.length; j += 1) {
      const nodeB = signalState.nodes[j];
      const dx = nodeA.x - nodeB.x;
      const dy = nodeA.y - nodeB.y;
      const distance = Math.hypot(dx, dy);

      if (distance > 180) {
        continue;
      }

      const opacity = (1 - distance / 180) * 0.16;
      ctx.strokeStyle = j % 2 === 0 ? `rgba(86, 231, 255, ${opacity})` : `rgba(255, 94, 149, ${opacity})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(nodeA.x, nodeA.y);
      ctx.lineTo(nodeB.x, nodeB.y);
      ctx.stroke();
    }
  }

  signalState.nodes.forEach((node, index) => {
    const nodeGlow = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.radius * 8);
    nodeGlow.addColorStop(0, index % 2 === 0 ? "rgba(86, 231, 255, 0.42)" : "rgba(255, 94, 149, 0.38)");
    nodeGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = nodeGlow;
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.radius * 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = index % 2 === 0 ? "rgba(86, 231, 255, 0.86)" : "rgba(255, 147, 85, 0.82)";
    ctx.beginPath();
    ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
    ctx.fill();
  });

  const beamY = ((window.scrollY * 0.18) % (height + 180)) - 90;
  const beam = ctx.createLinearGradient(0, beamY, width, beamY + 120);
  beam.addColorStop(0, "rgba(255, 94, 149, 0)");
  beam.addColorStop(0.46, "rgba(255, 94, 149, 0.08)");
  beam.addColorStop(0.52, "rgba(86, 231, 255, 0.14)");
  beam.addColorStop(0.66, "rgba(255, 147, 85, 0.06)");
  beam.addColorStop(1, "rgba(255, 147, 85, 0)");
  ctx.fillStyle = beam;
  ctx.fillRect(0, beamY, width, 160);

  signalState.rafId = window.requestAnimationFrame(drawSignalField);
}

function setupSignalCanvas() {
  if (!signalCanvas || reducedMotionQuery.matches) {
    return;
  }

  resizeSignalCanvas();
  window.addEventListener("resize", resizeSignalCanvas);
  signalState.rafId = window.requestAnimationFrame(drawSignalField);
}

function setupToneObserver() {
  if (!toneSections.length) {
    return;
  }

  let ticking = false;

  const syncTone = () => {
    ticking = false;

    const readingLine = window.innerHeight * 0.18;
    const readingTarget = document
      .elementsFromPoint(window.innerWidth * 0.5, readingLine)
      .find(
        (element) =>
          element instanceof HTMLElement &&
          element !== document.body &&
          element.hasAttribute("data-tone")
      );

    if (readingTarget instanceof HTMLElement) {
      document.body.dataset.tone = readingTarget.getAttribute("data-tone") || "hero";
      return;
    }

    let activeSection = toneSections[0];

    toneSections.forEach((section) => {
      const rect = section.getBoundingClientRect();

      if (rect.top <= readingLine) {
        activeSection = section;
      }
    });

    document.body.dataset.tone = activeSection?.getAttribute("data-tone") || "hero";
  };

  const requestSync = () => {
    if (ticking) {
      return;
    }

    ticking = true;
    window.requestAnimationFrame(syncTone);
  };

  syncTone();
  window.addEventListener("scroll", requestSync, { passive: true });
  window.addEventListener("resize", requestSync);
  window.addEventListener("hashchange", requestSync);
  window.addEventListener("load", requestSync);
  window.setTimeout(requestSync, 120);
}

function setupIntroOverlay() {
  if (!introOverlay) {
    return;
  }

  if (reducedMotionQuery.matches) {
    introOverlay.classList.add("is-dismissed");
    document.body.classList.add("is-loaded");
    return;
  }

  document.body.classList.add("intro-active");

  window.setTimeout(() => {
    introOverlay.classList.add("is-dismissed");
    document.body.classList.remove("intro-active");
    document.body.classList.add("is-loaded");
  }, 1850);
}

function setupScrollChrome() {
  if (!siteHeader) {
    return;
  }

  const syncHeader = () => {
    siteHeader.classList.toggle("is-condensed", window.scrollY > 28);
  };

  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });
}

function supportsPremiumMotion() {
  return finePointerQuery.matches && !reducedMotionQuery.matches;
}

function renderProducts(filter = "all") {
  if (!productGrid) {
    return;
  }

  const filteredProducts =
    filter === "all" ? products : products.filter((product) => product.category === filter);

  productGrid.innerHTML = filteredProducts
    .map((product) => {
      const swatches = product.swatches
        .map((swatch) => `<span class="swatch" style="background:${swatch}"></span>`)
        .join("");

      const meta = product.meta.map((item) => `<span>${item}</span>`).join("");
      const templateTypeId = getTemplateTypeIdForProduct(product);
      const templatePresetId = getTemplatePreset(product.id)?.id || "";
      const opensTemplateLab = Boolean(templateTypeId);
      const primaryAction = opensTemplateLab
        ? `data-open-template="${templatePresetId}" data-template-type="${templateTypeId}"`
        : `data-jump-platform="${product.platform}"`;
      const primaryLabel = opensTemplateLab ? "Customize this" : "Get this vibe";
      const primaryCursorText = opensTemplateLab ? "Custom" : "Build";

      return `
        <article class="product-card tilt-card" data-cursor-text="Inspect">
          <div
            class="product-card__visual product-card__visual--photo"
            style="--card-accent:${product.accent}"
            data-open-preview="${product.id}"
            data-cursor-text="Inspect"
          >
            <img
              class="product-card__image"
              src="${product.image}"
              alt="${product.imageAlt}"
              style="object-position:${product.imagePosition}"
            />
            <div class="product-card__visual-inner"></div>
          </div>

          <div class="product-card__top">
            <div>
              <small>${product.label}</small>
              <h3>${product.title}</h3>
            </div>
            <div>
              <span class="product-badge">${product.badge}</span>
              <div class="price-tag">${product.price}</div>
            </div>
          </div>

          <p>${product.description}</p>
          <div class="swatch-row" aria-label="Color swatches">${swatches}</div>
          <div class="product-meta-list">${meta}</div>

          <div class="product-card__actions">
            <button
              class="product-link product-link--primary magnetic-target"
              type="button"
              ${primaryAction}
              data-cursor-text="${primaryCursorText}"
            >
              ${primaryLabel}
            </button>
            <button
              class="product-link product-link--secondary magnetic-target"
              type="button"
              data-open-preview="${product.id}"
              data-cursor-text="360"
            >
              View 360 Applied
            </button>
          </div>
        </article>
      `;
    })
    .join("");

  registerMotionTargets();
}

function setActiveButton(buttons, activeButton, className = "is-active") {
  buttons.forEach((button) => {
    button.classList.toggle(className, button === activeButton);
  });
}

function renderBundle() {
  if (!bundleCard) {
    return;
  }

  const bundle = bundleMatrix[bundleState.platform][bundleState.mood];
  const bundleItems = bundle.items.map((item) => `<span>${item}</span>`).join("");

  bundleCard.style.setProperty("--bundle-accent", bundle.accent);
  bundleCard.style.setProperty("--bundle-secondary", bundle.secondary);

  bundleCard.innerHTML = `
    <div class="bundle-visual bundle-visual--photo" data-cursor-text="Preview">
      <img class="bundle-visual__image" src="${bundle.image}" alt="${bundle.imageAlt}" />
    </div>

    <div class="bundle-content">
      <span class="bundle-label">${bundle.label}</span>
      <h3>${bundle.title}</h3>
      <p>${bundle.description}</p>
      <div class="bundle-items">${bundleItems}</div>
    </div>

    <div class="bundle-bottom">
      <div class="bundle-price">
        <span>Suggested bundle price</span>
        <strong>${bundle.price}</strong>
      </div>

      <a
        class="button button-primary magnetic-target"
        href="#shop"
        data-cursor-text="Shop"
      >
        Lock This Loadout
      </a>
    </div>
  `;

  registerMotionTargets();
}

function syncBundlePlatform(platform) {
  bundleState.platform = platform;

  if (!platformToggle) {
    return;
  }

  const buttons = [...platformToggle.querySelectorAll("[data-platform]")];
  const activeButton = buttons.find((button) => button.dataset.platform === platform);

  if (activeButton) {
    setActiveButton(buttons, activeButton);
  }

  renderBundle();
}

function setupFilters() {
  if (!filterButtons.length) {
    return;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setActiveButton(filterButtons, button);
      renderProducts(button.dataset.filter);
    });
  });
}

function setupBuilder() {
  if (platformToggle) {
    const platformButtons = [...platformToggle.querySelectorAll("[data-platform]")];

    platformButtons.forEach((button) => {
      button.addEventListener("click", () => {
        bundleState.platform = button.dataset.platform;
        setActiveButton(platformButtons, button);
        renderBundle();
      });
    });
  }

  if (moodToggle) {
    const moodButtons = [...moodToggle.querySelectorAll("[data-mood]")];

    moodButtons.forEach((button) => {
      button.addEventListener("click", () => {
        bundleState.mood = button.dataset.mood;
        setActiveButton(moodButtons, button);
        renderBundle();
      });
    });
  }
}

function setupProductActions() {
  if (!productGrid) {
    return;
  }

  productGrid.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const previewId = target.dataset.openPreview || target.closest("[data-open-preview]")?.dataset.openPreview;

    if (previewId) {
      openProductModal(previewId);
      return;
    }

    const templateButton = target.closest("[data-template-type]");

    if (templateButton instanceof HTMLElement && templateButton.dataset.openTemplate !== undefined) {
      focusTemplateLab({
        presetId: templateButton.dataset.openTemplate || "",
        typeId: templateButton.dataset.templateType || "",
      });
      return;
    }

    const platform = target.dataset.jumpPlatform;

    if (!platform) {
      return;
    }

    const normalizedPlatform = platform === "xbox" ? "xbox" : platform;
    syncBundlePlatform(normalizedPlatform);
    document.getElementById("builder")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function renderProductModalView() {
  if (
    !productModal ||
    !productModalImage ||
    !productModalLabel ||
    !productModalTitle ||
    !productModalDescription ||
    !productModalViewLabel ||
    !productModalThumbs ||
    !productModalPrev ||
    !productModalNext
  ) {
    return;
  }

  const product = productLookup.get(modalState.productId);

  if (!product) {
    return;
  }

  const gallery = getProductGallery(product);
  const currentView = gallery[modalState.viewIndex] || gallery[0];

  productModalImage.src = currentView.src;
  productModalImage.alt = currentView.alt;
  productModalLabel.textContent = product.label;
  productModalTitle.textContent = product.title;
  productModalViewLabel.textContent = currentView.label;
  productModalDescription.textContent = product.description;

  productModalThumbs.innerHTML = gallery
    .map(
      (view, index) => `
        <button
          class="product-modal__thumb magnetic-target ${index === modalState.viewIndex ? "is-active" : ""}"
          type="button"
          data-modal-view-index="${index}"
          data-cursor-text="View"
        >
          <img src="${view.src}" alt="${view.alt}" />
          <span>${view.label}</span>
        </button>
      `
    )
    .join("");

  productModalPrev.disabled = modalState.viewIndex === 0;
  productModalNext.disabled = modalState.viewIndex === gallery.length - 1;
  registerMotionTargets();
}

function openProductModal(productId) {
  if (!productModal) {
    return;
  }

  modalState.productId = productId;
  modalState.viewIndex = 0;
  renderProductModalView();
  productModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeProductModal() {
  if (!productModal) {
    return;
  }

  productModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  modalState.productId = null;
  modalState.viewIndex = 0;
}

function shiftProductModalView(direction) {
  const product = productLookup.get(modalState.productId);

  if (!product) {
    return;
  }

  const gallery = getProductGallery(product);
  const nextIndex = modalState.viewIndex + direction;

  if (nextIndex < 0 || nextIndex >= gallery.length) {
    return;
  }

  modalState.viewIndex = nextIndex;
  renderProductModalView();
}

function setupProductModal() {
  if (
    !productModal ||
    !productModalBackdrop ||
    !productModalClose ||
    !productModalThumbs ||
    !productModalPrev ||
    !productModalNext
  ) {
    return;
  }

  productModalBackdrop.addEventListener("click", closeProductModal);
  productModalClose.addEventListener("click", closeProductModal);
  productModalPrev.addEventListener("click", () => shiftProductModalView(-1));
  productModalNext.addEventListener("click", () => shiftProductModalView(1));

  productModalThumbs.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const thumb = target.closest("[data-modal-view-index]");

    if (!(thumb instanceof HTMLElement)) {
      return;
    }

    modalState.viewIndex = Number(thumb.dataset.modalViewIndex || 0);
    renderProductModalView();
  });

  document.addEventListener("keydown", (event) => {
    if (productModal.getAttribute("aria-hidden") !== "false") {
      return;
    }

    if (event.key === "Escape") {
      closeProductModal();
      return;
    }

    if (event.key === "ArrowLeft") {
      shiftProductModalView(-1);
    }

    if (event.key === "ArrowRight") {
      shiftProductModalView(1);
    }
  });
}

function setupReveal() {
  if (!revealNodes.length) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealNodes.forEach((node) => observer.observe(node));
}

function duplicateTicker() {
  if (!tickerTrack) {
    return;
  }

  tickerTrack.innerHTML = `${tickerTrack.innerHTML}${tickerTrack.innerHTML}`;
}

function registerMotionTargets() {
  bindMagneticTargets();
  bindTiltCards();
}

function bindMagneticTargets() {
  const magneticTargets = document.querySelectorAll(".magnetic-target");

  magneticTargets.forEach((target) => {
    if (!(target instanceof HTMLElement) || target.dataset.magneticBound === "true") {
      return;
    }

    target.dataset.magneticBound = "true";

    target.addEventListener("pointermove", (event) => {
      if (!supportsPremiumMotion() || event.pointerType !== "mouse") {
        return;
      }

      const rect = target.getBoundingClientRect();
      const strength = Number(target.dataset.magneticStrength || 16);
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;

      target.style.setProperty("--magnetic-x", `${(x / rect.width) * strength}px`);
      target.style.setProperty("--magnetic-y", `${(y / rect.height) * strength}px`);
    });

    target.addEventListener("pointerleave", () => {
      target.style.setProperty("--magnetic-x", "0px");
      target.style.setProperty("--magnetic-y", "0px");
      target.style.setProperty("--magnetic-scale", "1");
    });
  });
}

function bindTiltCards() {
  const tiltCards = document.querySelectorAll(".tilt-card");

  tiltCards.forEach((card) => {
    if (!(card instanceof HTMLElement) || card.dataset.tiltBound === "true") {
      return;
    }

    card.dataset.tiltBound = "true";

    card.addEventListener("pointermove", (event) => {
      if (!supportsPremiumMotion() || event.pointerType !== "mouse") {
        return;
      }

      const rect = card.getBoundingClientRect();
      const relativeX = (event.clientX - rect.left) / rect.width;
      const relativeY = (event.clientY - rect.top) / rect.height;
      const rotateY = (relativeX - 0.5) * 14;
      const rotateX = (0.5 - relativeY) * 12;

      card.classList.add("is-tilting");
      card.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
      card.style.setProperty("--glow-x", `${(relativeX * 100).toFixed(2)}%`);
      card.style.setProperty("--glow-y", `${(relativeY * 100).toFixed(2)}%`);
    });

    card.addEventListener("pointerleave", () => {
      card.classList.remove("is-tilting");
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.style.setProperty("--glow-x", "50%");
      card.style.setProperty("--glow-y", "50%");
    });
  });
}

function updateCursorTarget(target) {
  if (!cursorLabel) {
    return;
  }

  const interactiveTarget = target instanceof Element ? target.closest("[data-cursor-text]") : null;
  const label = interactiveTarget?.dataset.cursorText?.trim() || "";

  cursorLabel.textContent = label;
  document.body.classList.toggle("cursor-engaged", label.length > 0);
}

function animateCursor() {
  if (!supportsPremiumMotion() || !cursorShell || !pointerLens) {
    return;
  }

  cursorState.currentX += (cursorState.targetX - cursorState.currentX) * 0.24;
  cursorState.currentY += (cursorState.targetY - cursorState.currentY) * 0.24;
  cursorState.lensX += (cursorState.targetX - cursorState.lensX) * 0.12;
  cursorState.lensY += (cursorState.targetY - cursorState.lensY) * 0.12;

  cursorShell.style.transform = `translate3d(${cursorState.currentX}px, ${cursorState.currentY}px, 0)`;
  pointerLens.style.transform = `translate3d(${cursorState.lensX}px, ${cursorState.lensY}px, 0)`;

  window.requestAnimationFrame(animateCursor);
}

function setupCustomCursor() {
  if (!cursorShell || !pointerLens || !supportsPremiumMotion()) {
    return;
  }

  document.body.classList.add("has-cursor");
  animateCursor();

  document.addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse" || !supportsPremiumMotion()) {
        return;
      }

      if (!cursorState.seeded) {
        cursorState.currentX = event.clientX;
        cursorState.currentY = event.clientY;
        cursorState.lensX = event.clientX;
        cursorState.lensY = event.clientY;
        cursorState.seeded = true;
      }

      cursorState.targetX = event.clientX;
      cursorState.targetY = event.clientY;

      document.body.classList.add("cursor-live");
      document.body.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.body.style.setProperty("--pointer-y", `${event.clientY}px`);

      updateCursorTarget(event.target);
    },
    { passive: true }
  );

  document.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse") {
      document.body.classList.add("cursor-pressed");
    }
  });

  document.addEventListener("pointerup", () => {
    document.body.classList.remove("cursor-pressed");
  });

  window.addEventListener("blur", () => {
    document.body.classList.remove("cursor-live", "cursor-engaged", "cursor-pressed");
  });

  document.addEventListener("mouseout", (event) => {
    if (event.relatedTarget === null) {
      document.body.classList.remove("cursor-live", "cursor-engaged", "cursor-pressed");
    }
  });
}

function setupHeroParallax() {
  if (!hero || !heroStage || !heroPanel) {
    return;
  }

  hero.addEventListener("pointermove", (event) => {
    if (!supportsPremiumMotion() || event.pointerType !== "mouse") {
      return;
    }

    const rect = hero.getBoundingClientRect();
    const relativeX = (event.clientX - rect.left) / rect.width - 0.5;
    const relativeY = (event.clientY - rect.top) / rect.height - 0.5;

    heroStage.classList.add("is-reactive");
    heroPanel.style.setProperty("--hero-tilt-x", `${(-relativeY * 10).toFixed(2)}deg`);
    heroPanel.style.setProperty("--hero-tilt-y", `${(relativeX * 12).toFixed(2)}deg`);
    heroPanel.style.setProperty("--hero-shift-x", `${(relativeX * 18).toFixed(2)}px`);
    heroPanel.style.setProperty("--hero-shift-y", `${(relativeY * 14).toFixed(2)}px`);
    heroPanel.style.setProperty("--hero-glow-x", `${((relativeX + 0.5) * 100).toFixed(2)}%`);
    heroPanel.style.setProperty("--hero-glow-y", `${((relativeY + 0.5) * 100).toFixed(2)}%`);
  });

  hero.addEventListener("pointerleave", () => {
    heroStage.classList.remove("is-reactive");
    heroPanel.style.setProperty("--hero-tilt-x", "0deg");
    heroPanel.style.setProperty("--hero-tilt-y", "0deg");
    heroPanel.style.setProperty("--hero-shift-x", "0px");
    heroPanel.style.setProperty("--hero-shift-y", "0px");
    heroPanel.style.setProperty("--hero-glow-x", "70%");
    heroPanel.style.setProperty("--hero-glow-y", "26%");
  });
}

renderProducts();
renderBundle();
renderTemplateLab();
setupFilters();
setupBuilder();
setupTemplateLab();
setupProductActions();
setupProductModal();
setupReveal();
duplicateTicker();
registerMotionTargets();
setupToneObserver();
setupIntroOverlay();
setupSignalCanvas();
setupScrollChrome();
setupCustomCursor();
setupHeroParallax();
