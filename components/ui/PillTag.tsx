export default function PillTag({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-block rounded-full border border-border-subtle bg-bg-card px-4 py-1.5 text-sm text-text-muted ${className}`}
    >
      {children}
    </span>
  );
}
