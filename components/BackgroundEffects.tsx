"use client";

export default function BackgroundEffects() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-cream" />

      <div className="absolute -left-40 top-[-10%] h-[600px] w-[600px] rounded-full bg-caramel/12 blur-[160px]" />
      <div className="absolute right-[-10%] top-[30%] h-[500px] w-[500px] rounded-full bg-espresso-700/8 blur-[160px]" />
      <div className="absolute bottom-[-15%] left-[20%] h-[550px] w-[550px] rounded-full bg-latte/25 blur-[180px]" />

      <div className="absolute inset-0 bg-noise mix-blend-multiply" />

      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "radial-gradient(1px 1px at 20% 30%, rgba(78,34,15,0.35) 0, transparent 100%), radial-gradient(1px 1px at 60% 70%, rgba(78,34,15,0.3) 0, transparent 100%), radial-gradient(1px 1px at 80% 20%, rgba(157,102,56,0.4) 0, transparent 100%), radial-gradient(1px 1px at 40% 85%, rgba(78,34,15,0.25) 0, transparent 100%)",
          backgroundSize: "600px 600px",
        }}
      />

      <div className="absolute inset-0 shadow-[inset_0_0_200px_80px_rgba(78,34,15,0.06)]" />
    </div>
  );
}
