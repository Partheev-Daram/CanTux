export const assets = {
  hero: "/images/hero-can.png",
  macro: "/images/hero-macro.png",
  heroMacro: "/images/hero-macro.png",
  redCan: "/images/red-can.png",
  blueCap: "/images/blue-cap.png",
  redCap: "/images/red-cap.png",
  comparison: "/images/comparison.png",
  retail: "/images/retail.png",
  gym: "/images/gym.png",
  home: "/images/home.png",
  backpack: "/images/backpack.png",
  airplane: "/images/airplane.png",
  fridge: "/images/fridge.png",
  picnic: "/images/picnic.png",
  designSheet: "/images/design-sheet.png",
  everyYear: "/images/every-year.png",
  oneSurface: "/images/one-surface.png",
  cantuxReveal: "/images/cantux-reveal.png",
  withoutCanTux: "/images/without-cantux.png",
  withCanTux: "/images/with-cantux.png",
  openSipClose: "/images/open-sip-close.png",
  worldChanged: "/images/world-changed.png",
  businessImpact: "/images/business-impact.png",
  aiCollaborator: "/images/ai-collaborator.png",
} as const;

export const metrics = [
  { value: "74%", label: "prefer packaging that protects the drinking surface" },
  { value: "61%", label: "say hygiene now guides everyday product choices" },
  { value: "48%", label: "expect a resealable option for life on the move" },
  { value: "2×", label: "show interest in considered, premium packaging" },
] as const;

export const lifecycle = ["Manufacturing", "Warehouse", "Truck", "Retail shelf", "Consumer refrigerator", "Your hands"];

export const productFeatures = [
  { number: "01", title: "TPE surface", text: "A soft-touch, food-contact-ready protective layer." },
  { number: "02", title: "Pressure fit", text: "A precise edge that seats cleanly around the can." },
  { number: "03", title: "Resealable", text: "A small ritual of closure for wherever the day goes." },
] as const;

export const useCases = [
  { label: "Office", image: assets.home },
  { label: "Gym", image: assets.gym },
  { label: "Travel", image: assets.airplane },
  { label: "Backpack", image: assets.backpack },
  { label: "Kitchen", image: assets.fridge },
  { label: "Outside", image: assets.picnic },
] as const;
