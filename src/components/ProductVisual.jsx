import { Footprints, Watch, Shirt, Gem, Sparkle } from "lucide-react";

const ICONS = {
  shoes: Footprints,
  watches: Watch,
  tshirts: Shirt,
  clothing: Shirt,
  accessories: Gem,
};

// A deterministic pseudo-random tilt/position so tiles feel hand-set, not looped.
function seedFrom(str = "") {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 1000;
  return h;
}

export default function ProductVisual({ category = "accessories", label = "", seedKey = "", className = "" }) {
  const Icon = ICONS[category] || Sparkle;
  const seed = seedFrom(seedKey || label);
  const rotate = ((seed % 6) - 3) * 0.6;
  const initial = (label || "FD").trim().charAt(0).toUpperCase();

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-charcoal via-ink to-[#141210] ${className}`}
    >
      {/* faint diagonal weave texture */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, var(--color-gold-light) 0px, var(--color-gold-light) 1px, transparent 1px, transparent 14px)",
        }}
      />
      {/* radial gold glow */}
      <div
        className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--color-gold)" }}
      />

      <div className="relative h-full w-full flex flex-col items-center justify-center gap-4 p-6">
        <div
          className="flex items-center justify-center w-16 h-16 rounded-full border border-gold-dim/50"
          style={{ transform: `rotate(${rotate}deg)` }}
        >
          <Icon className="w-7 h-7 text-gold-light" strokeWidth={1.25} />
        </div>
        <span className="font-display text-2xl text-cream/90 tracking-wide">{initial}</span>
      </div>

      <div className="absolute bottom-3 left-3 text-[9px] tracking-wide-label uppercase text-cream/40">
        Fashion Darbaar
      </div>
    </div>
  );
}
