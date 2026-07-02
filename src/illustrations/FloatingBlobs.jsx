export function FloatingBlobs({ className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-primary/30 blur-3xl animate-blob" />
      <div className="absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-violet/25 blur-3xl animate-blob [animation-delay:4s]" />
      <div className="absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-accent/20 blur-3xl animate-blob [animation-delay:8s]" />
    </div>
  )
}
