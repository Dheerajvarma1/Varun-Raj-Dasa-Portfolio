import { useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Eye, ScanLine, Sparkles } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { PROFILE } from '@/data/portfolio'
import { cn } from '@/lib/utils'

type PortraitEffect = 'spotlight' | 'scan' | 'color'

interface InteractivePortraitProps {
  className?: string
  compact?: boolean
}

const WAVE_BARS = [16, 28, 22, 36, 18, 32, 24, 14]

export function InteractivePortrait({
  className,
  compact = false,
}: InteractivePortraitProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [effect, setEffect] = useState<PortraitEffect>('spotlight')
  const [hovered, setHovered] = useState(false)

  const normX = useMotionValue(0)
  const normY = useMotionValue(0)
  const cursorX = useMotionValue(220)
  const cursorY = useMotionValue(220)

  const smoothX = useSpring(cursorX, { stiffness: 320, damping: 28 })
  const smoothY = useSpring(cursorY, { stiffness: 320, damping: 28 })

  const rotateX = useSpring(useTransform(normY, [-0.5, 0.5], [6, -6]), {
    stiffness: 220,
    damping: 22,
  })
  const rotateY = useSpring(useTransform(normX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 220,
    damping: 22,
  })

  const lensMask = useMotionTemplate`radial-gradient(155px circle at ${smoothX}px ${smoothY}px, black 35%, transparent 100%)`
  const glowOverlay = useMotionTemplate`radial-gradient(240px circle at ${smoothX}px ${smoothY}px, rgba(255,255,255,0.18), transparent 72%)`

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = e.clientX - rect.left
    const py = e.clientY - rect.top
    cursorX.set(px)
    cursorY.set(py)
    normX.set(px / rect.width - 0.5)
    normY.set(py / rect.height - 0.5)
  }

  const handlePointerLeave = () => {
    setHovered(false)
    normX.set(0)
    normY.set(0)
  }

  return (
    <div style={{ perspective: 1100 }} className="w-full">
      <motion.div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={handlePointerLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={cn(
          'group relative w-full overflow-hidden rounded-3xl border border-border/85 bg-zinc-950 shadow-2xl select-none',
          compact ? 'h-88 sm:h-[420px]' : 'h-[440px] sm:h-[520px] lg:h-[550px]',
          className
        )}
      >
        {/* Base Layer: High-Contrast Monochrome B&W Portrait */}
        <img
          src={PROFILE.portraitUrl}
          alt={PROFILE.name}
          className={cn(
            'h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]',
            compact ? 'object-[50%_28%]' : 'object-[50%_20%]',
            effect === 'color'
              ? 'grayscale-0 contrast-105'
              : 'grayscale contrast-125 brightness-95'
          )}
        />

        {/* Color-Reveal Spotlight Lens Layer */}
        {effect === 'spotlight' && (
          <motion.img
            src={PROFILE.portraitUrl}
            alt=""
            aria-hidden
            style={{
              WebkitMaskImage: lensMask,
              maskImage: lensMask,
              opacity: hovered ? 1 : 0.65,
            }}
            className={cn(
              'pointer-events-none absolute inset-0 h-full w-full object-cover contrast-105 transition-opacity duration-300 group-hover:scale-[1.03]',
              compact ? 'object-[50%_28%]' : 'object-[50%_20%]'
            )}
          />
        )}

        {/* Acoustic Scanwave Beam Layer */}
        {effect === 'scan' && (
          <motion.div
            aria-hidden
            animate={{ y: ['-10%', '110%', '-10%'] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-white/25 to-transparent backdrop-blur-[1px]"
          >
            <div className="h-[1px] w-full bg-white/80 shadow-[0_0_16px_rgba(255,255,255,0.9)]" />
          </motion.div>
        )}

        {/* Pointer Specular Glint */}
        <motion.div
          aria-hidden
          style={{ background: glowOverlay, opacity: hovered ? 1 : 0 }}
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        />

        {/* Subtle Reticle Following Lens */}
        {effect === 'spotlight' && hovered && (
          <motion.div
            aria-hidden
            style={{
              x: smoothX,
              y: smoothY,
            }}
            className="pointer-events-none absolute top-0 left-0 -mt-14 -ml-14 size-28 rounded-full border border-white/45 shadow-[0_0_25px_rgba(255,255,255,0.2)]"
          />
        )}

        {/* Dark vignette gradient for legible overlay chrome */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/35"
        />

        {/* Top Badges */}
        <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
          <Badge
            variant="outline"
            className="gap-1.5 border-white/25 bg-black/55 font-mono text-[10px] text-white backdrop-blur-md"
          >
            <span className="size-1.5 animate-pulse rounded-full bg-white" />
            {effect === 'spotlight'
              ? 'HOVER · COLOR LENS'
              : effect === 'scan'
                ? 'NOIR SCANWAVE'
                : 'NATURAL COLOR'}
          </Badge>

          {!compact && (
            <div className="flex h-6 items-end gap-0.5 rounded-full border border-white/20 bg-black/55 px-2.5 py-1.5 backdrop-blur-md">
              {WAVE_BARS.map((h, i) => (
                <motion.span
                  key={i}
                  animate={{ height: [4, h * 0.45, 5] }}
                  transition={{
                    duration: 1.1 + i * 0.12,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="w-[2px] rounded-full bg-white/85"
                />
              ))}
            </div>
          )}
        </div>

        {/* Bottom Info & Interactive Effect Mode Switcher */}
        <div className="absolute right-4 bottom-4 left-4 flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-0.5 text-white">
            <div className="font-heading text-lg font-bold tracking-tight sm:text-xl">
              {PROFILE.name}
            </div>
            <div className="font-mono text-[11px] text-white/75">
              B.Tech CSE · Anurag University
            </div>
          </div>

          <div
            className="flex items-center gap-1 rounded-full border border-white/20 bg-black/65 p-1 backdrop-blur-md"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setEffect('spotlight')}
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] transition-colors',
                effect === 'spotlight'
                  ? 'bg-white text-black font-semibold'
                  : 'text-white/75 hover:text-white'
              )}
            >
              <Sparkles className="size-3" />
              Lens
            </button>
            <button
              type="button"
              onClick={() => setEffect('scan')}
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] transition-colors',
                effect === 'scan'
                  ? 'bg-white text-black font-semibold'
                  : 'text-white/75 hover:text-white'
              )}
            >
              <ScanLine className="size-3" />
              Scan
            </button>
            <button
              type="button"
              onClick={() => setEffect('color')}
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] transition-colors',
                effect === 'color'
                  ? 'bg-white text-black font-semibold'
                  : 'text-white/75 hover:text-white'
              )}
            >
              <Eye className="size-3" />
              Color
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
