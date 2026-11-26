export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="ambient-drift-layer absolute -top-32 -left-32 h-[34rem] w-[34rem] rounded-full bg-emerald/10 blur-3xl" />
      <div className="ambient-drift-layer absolute top-1/3 -right-28 h-[30rem] w-[30rem] rounded-full bg-lime/15 blur-3xl" />
      <div className="ambient-drift-layer absolute -bottom-32 left-1/4 h-[28rem] w-[28rem] rounded-full bg-forest/8 blur-3xl" />
    </div>
  );
}
