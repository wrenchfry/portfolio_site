import { useEffect, useRef } from 'react'
import { SPRITE_HEIGHT, SPRITE_WIDTH, drawWrenchfry } from '../../lib/drawWrenchfry'

interface WrenchfrySpriteProps {
  scale: number
  className?: string
  interactive?: boolean
  portrait?: boolean
}

export function WrenchfrySprite({
  scale,
  className,
  portrait = false,
}: WrenchfrySpriteProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')

    if (!canvas || !context) {
      return
    }

    if (portrait) {
      const full = document.createElement('canvas')
      full.width = SPRITE_WIDTH * scale
      full.height = SPRITE_HEIGHT * scale
      const fullContext = full.getContext('2d')
      if (!fullContext) return
      drawWrenchfry(fullContext, scale, 0, 0)
      context.imageSmoothingEnabled = false
      context.clearRect(0, 0, canvas.width, canvas.height)
      context.drawImage(full, 2 * scale, 0, 24 * scale, 23 * scale, 0, 0, canvas.width, canvas.height)
    } else {
      drawWrenchfry(context, scale, 0, 0)
    }
  }, [scale, portrait])

  return (
    <canvas
      role="img"
      aria-label={portrait ? 'Wrenchfry upper-body pixel portrait with red cap and coffee' : 'Wrenchfry, a pixel-art character holding a coffee'}
      className={`pixel-canvas ${className ?? ''}`}
      height={(portrait ? 23 : SPRITE_HEIGHT) * scale}
      ref={canvasRef}
      width={(portrait ? 24 : SPRITE_WIDTH) * scale}
    />
  )
}
