const items = [
  'CREATIVE DEVELOPER',
  'AI ENTHUSIAST',
  'REACT • THREE.JS',
  'UI / UX DESIGN',
  'PROBLEM SOLVER',
  'OPEN TO WORK',
]

export default function Marquee() {
  const row = [...items, ...items]
  return (
    <div className="relative overflow-hidden border-y border-lime-400/20 bg-lime-400/[0.04] py-4">
      <div className="animate-marquee flex w-max items-center">
        {row.map((t, i) => (
          <span key={i} className="flex items-center">
            <span className="font-display text-sm font-semibold tracking-[0.25em] text-zinc-300">{t}</span>
            <span className="mx-8 text-lime-400">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
