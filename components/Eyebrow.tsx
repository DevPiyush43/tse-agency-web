interface EyebrowProps {
  children: React.ReactNode;
  dot?: boolean;
  className?: string;
}

export function Eyebrow({
  children,
  dot = true,
  className = "",
}: EyebrowProps) {
  return (
    <div
      className={`inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-maroon dark:text-amberwarm ${className}`}
    >
      {dot && (
        <span
          aria-hidden="true"
          className="inline-block h-1.5 w-1.5 rounded-full bg-maroon dark:bg-amberwarm"
        />
      )}
      <span>{children}</span>
    </div>
  );
}
