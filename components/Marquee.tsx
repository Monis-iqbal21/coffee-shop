const WORDS = [
  "Single Origin",
  "Small Batch",
  "Roasted Daily",
  "Ethically Sourced",
  "Slow Brewed",
  "Award Winning",
];

export default function Marquee() {
  const items = [...WORDS, ...WORDS];

  return (
    <div className="relative overflow-hidden border-y border-espresso-950/10 bg-espresso-900 py-6">
      <div className="flex w-max animate-marquee gap-10">
        {items.map((word, i) => (
          <div key={i} className="flex items-center gap-10">
            <span className="font-serif-display text-2xl italic text-cream/35 md:text-3xl">
              {word}
            </span>
            <span className="text-gold/50">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
