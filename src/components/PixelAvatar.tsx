const colors: Record<string, string> = {
  p: '#b3a0d8', b: '#8f9fe8', g: '#a5e8b0', o: '#fbb15f', w: '#fff',
}

// Each letter is one colored square in an 8 by 8 grid.
export function PixelAvatar({ pixels }: { pixels: string }) {
  return (
    <svg width="48" height="48" viewBox="0 0 8 8" shapeRendering="crispEdges" style={{ borderRadius: '50%' }} aria-hidden="true">
      {[...pixels.replace(/\s/g, '')].map((letter, index) => (
        <rect key={index} x={index % 8} y={Math.floor(index / 8)} width="1" height="1" fill={colors[letter]} />
      ))}
    </svg>
  )
}
