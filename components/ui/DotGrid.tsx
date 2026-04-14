export default function DotGrid({ absolute = false }: { absolute?: boolean }) {
  return (
    <div
      className={`${absolute ? "absolute" : "fixed"} inset-0 z-0 pointer-events-none opacity-[0.04]`}
      style={{
        backgroundImage: `radial-gradient(circle, #ffffff 1px, transparent 1px)`,
        backgroundSize: "24px 24px",
      }}
    />
  );
}
