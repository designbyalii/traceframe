// One petal, drawn three times and rotated a third of a turn each time.
const petal = 'M5.6 14.1A32 32 0 0 1 58.4 14.1Q32 36.3 5.6 14.1Z'

export function Logo({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
      {[0, 120, 240].map((angle) => (
        <path key={angle} d={petal} transform={`rotate(${angle} 32 32)`} />
      ))}
    </svg>
  )
}
