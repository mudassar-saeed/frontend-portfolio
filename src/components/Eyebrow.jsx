export default function Eyebrow({ children }) {
  return (
    <div className="font-mono text-[13px] tracking-[0.08em] uppercase text-[var(--accent)] flex items-center gap-2.5 mb-4">
      <span className="w-[18px] h-px bg-[var(--accent)]" aria-hidden="true" />
      {children}
    </div>
  )
}
