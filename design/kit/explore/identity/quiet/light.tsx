import { useEffect, useRef } from "react"

// Shade one still field. Only its position and intensity change on input.
export function Light() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const context = ref.current?.getContext("2d")
    if (!context) return
    const { width, height } = context.canvas
    const field = context.createImageData(width, height)
    for (let x = 0; x < width; x++) {
      const curve = 315 - 102 * Math.sin(x / 188 - 4.1) - .17 * (x - 720)
      const spread = 112 + 40 * Math.sin(x / 163)
      const left = Math.exp(-(((x - 385) / 307) ** 2))
      const right = Math.exp(-(((x - 1030) / 289) ** 2))
      for (let y = 0; y < height; y++) {
        const d = (y - curve) / spread
        const ribbon = Math.exp(-d * d)
        const bloom = Math.exp(-(((y - 327) / 213) ** 2))
        const luminance = (left + right) * (.086 * ribbon + .048 * bloom)
        const pixel = (y * width + x) * 4
        field.data[pixel] = 45
        field.data[pixel + 1] = 212
        field.data[pixel + 2] = 191
        field.data[pixel + 3] = 255 * luminance + Math.random() - .5
      }
    }
    context.putImageData(field, 0, 0)
  }, [])
  return <div data-name="light" className="atmosphere" aria-hidden="true">
    <canvas width="1440" height="778" ref={ref} />
  </div>
}
