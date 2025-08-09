export function convertYawToLong(yawDeg: number): number {
  return (yawDeg * Math.PI) / 180
}

export function convertPitchToLat(pitchDeg: number): number {
  return (pitchDeg * Math.PI) / 180
}

// Placeholder: menghasilkan marker bulat sederhana. Nanti bisa diganti render ikon Lucide -> data URI
export function getLucideIconUrl(_iconName: string, color: string = '#ffffff'): string {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'>\n  <circle cx='16' cy='16' r='10' fill='${color}' fill-opacity='0.9' />\n</svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}
