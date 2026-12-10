import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Disc3,
  GraduationCap,
  Guitar,
  Layers,
  Music,
  Piano,
  Sparkles,
  Terminal,
  Volume2,
} from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '@/components/icons/BrandIcons'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card'
import { InteractivePortrait } from '@/components/motion/InteractivePortrait'
import {
  Magnetic,
  PageTransition,
  SpotlightSurface,
} from '@/components/motion/MotionPrimitives'
import {
  GUITAR_STRINGS,
  type GuitarStringDef,
} from '@/data/instruments'

const Guitar3DScene = lazy(() =>
  import('@/components/three/Guitar3DScene').then((m) => ({ default: m.Guitar3DScene }))
)
const Piano3DScene = lazy(() =>
  import('@/components/three/Piano3DScene').then((m) => ({ default: m.Piano3DScene }))
)
import {
  CAPABILITIES,
  CERTIFICATIONS,
  PROFILE,
  PROJECTS,
  TECH_STACK_MARQUEE,
} from '@/data/portfolio'
import { playGuitarString } from '@/lib/audioSynth'
import { cn } from '@/lib/utils'

const ANIMATION_WORLDS = [
  {
    to: '/',
    num: '01',
    name: 'Home',
    style: 'Interactive Portrait & 3D Stage',
    desc: 'Color-lens portrait effect, kinetic typography & live 3D guitar + grand piano.',
  },
  {
    to: '/work',
    num: '02',
    name: 'Work',
    style: 'Shared-Layout Morphing',
    desc: 'Repository studies & interactive web builds with layoutId filter choreography.',
  },
  {
    to: '/lab',
    num: '03',
    name: 'Lab',
    style: 'Playable 3D Piano, Guitar & Physics',
    desc: 'Playable 3D keyboard & guitar strings with Web Audio synth, pipeline tracer & sliders.',
  },
  {
    to: '/experience',
    num: '04',
    name: 'Experience',
    style: 'Scroll-Linked Timeline & Certs',
    desc: 'Anurag University B.Tech CSE track, NVIDIA/Anthropic/OpenAI/Azure credentials & skill matrix.',
  },
  {
    to: '/contact',
    num: '05',
    name: 'Contact',
    style: 'Multi-Step Morph & Path Draw',
    desc: 'Sliding wizard steps, SVG path confirmation & direct Boduppal/Hyderabad contact.',
  },
]

export function HomePage() {
  const [marqueePaused, setMarqueePaused] = useState(false)
  const [pluckedTimestamps, setPluckedTimestamps] = useState<Record<number, number>>({})
  const [lastNote, setLastNote] = useState<string>('Click any string or strum')

  const handlePluck = (def: GuitarStringDef) => {
    setPluckedTimestamps((prev) => ({ ...prev, [def.index]: performance.now() }))
    setLastNote(`Plucked ${def.name} (${def.freq.toFixed(1)} Hz)`)
  }

  const strumChord = () => {
    GUITAR_STRINGS.forEach((str, idx) => {
      window.setTimeout(() => {
        playGuitarString(str.freq)
        setPluckedTimestamps((prev) => ({ ...prev, [str.index]: performance.now() }))
      }, idx * 55)
    })
    setLastNote('Strummed Em11 Open Chord')
  }

  return (
    <PageTransition>
      <div className="mx-auto flex max-w-6xl flex-col gap-20 px-4 py-10 sm:px-6 md:py-14">
        {/* HERO: Left Bio & Kinetic Headline | Right BIG Interactive Portrait */}
        <section className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div
            aria-hidden
            className="bg-staff-lines pointer-events-none absolute -inset-x-6 top-2 -z-10 h-64 opacity-25 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          />

          <div className="space-y-6 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-2"
            >
              <Badge
                variant="outline"
                className="gap-1.5 border-foreground/25 bg-card px-3 py-1 font-mono text-[11px] text-foreground"
              >
                <GraduationCap className="size-3.5" />
                B.TECH CSE · ANURAG UNIVERSITY
              </Badge>
              <Badge variant="secondary" className="font-mono text-[11px]">
                {PROFILE.location}
              </Badge>
            </motion.div>

            <h1 className="font-heading text-4xl leading-[1.04] font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]">
              {PROFILE.heroHeadline.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className={cn('inline-block', i === 1 && 'text-muted-foreground')}
                    initial={{ y: '115%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.08 + i * 0.1,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34 }}
              className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base"
            >
              Hi, I&apos;m <strong className="font-semibold text-foreground">{PROFILE.name}</strong>
              — {PROFILE.heroSubcopy}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.44 }}
              className="flex flex-wrap items-center gap-3"
            >
              <Magnetic strength={0.22}>
                <Link
                  to="/work"
                  className={cn(
                    buttonVariants({ size: 'lg' }),
                    'h-11 gap-2 rounded-full px-6 font-medium shadow-sm'
                  )}
                >
                  Explore Studies &amp; Work
                  <ArrowRight className="size-4" />
                </Link>
              </Magnetic>

              <Magnetic strength={0.18}>
                <Link
                  to="/lab"
                  className={cn(
                    buttonVariants({ variant: 'outline', size: 'lg' }),
                    'h-11 gap-2 rounded-full px-6 font-medium'
                  )}
                >
                  <Disc3 className="size-4" />
                  Play 3D Instruments Lab
                </Link>
              </Magnetic>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'icon' }),
                  'size-11 rounded-full'
                )}
              >
                <GitHubIcon className="size-4" />
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Profile"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'icon' }),
                  'size-11 rounded-full'
                )}
              >
                <LinkedInIcon className="size-4" />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.55 }}
              className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4"
            >
              {PROFILE.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-border/75 bg-card/65 p-3 backdrop-blur-xs"
                >
                  <div className="font-heading text-base font-bold text-foreground sm:text-lg">
                    {metric.value}
                  </div>
                  <div className="text-[11px] font-medium text-muted-foreground">
                    {metric.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT COLUMN: BIG Interactive Monochrome/Color-Lens Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <InteractivePortrait />
          </motion.div>
        </section>

        {/* FULL-WIDTH 3D GUITAR & 3D GRAND PIANO SHOWCASE */}
        <section className="space-y-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <Badge variant="outline" className="gap-1.5 font-mono text-[11px]">
                <Music className="size-3" />
                INTERACTIVE 3D INSTRUMENTS
              </Badge>
              <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                3D Acoustic &amp; Grand Piano Stage
              </h2>
            </div>
            <Link
              to="/lab"
              className={cn(
                buttonVariants({ variant: 'outline', size: 'sm' }),
                'w-fit gap-1.5 rounded-full font-mono text-xs'
              )}
            >
              <Piano className="size-3.5" />
              Open Full Playable Keybed in Lab
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* 3D Guitar Card */}
            <Card className="overflow-hidden border-border/80 bg-card/85 lg:col-span-6">
              <CardHeader className="border-b border-border/60 pb-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <CardTitle className="flex items-center gap-2 font-heading text-lg">
                      <Guitar className="size-4" />
                      Interactive 3D Guitar
                    </CardTitle>
                    <CardDescription className="font-mono text-[11px]">
                      Click any of the 6 strings or drag to rotate 360°
                    </CardDescription>
                  </div>
                  <Button
                    size="xs"
                    variant="secondary"
                    onClick={strumChord}
                    className="gap-1.5 font-mono text-xs"
                  >
                    <Guitar className="size-3.5" />
                    Strum Em11
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="bg-dot-matrix relative overflow-hidden rounded-xl border border-border/80 bg-background/95">
                  <Suspense
                    fallback={
                      <div className="flex h-72 w-full items-center justify-center font-mono text-xs text-muted-foreground sm:h-80">
                        Loading 3D Guitar...
                      </div>
                    }
                  >
                    <Guitar3DScene
                      pluckedTimestamps={pluckedTimestamps}
                      onPluckString={handlePluck}
                      className="h-72 w-full sm:h-80"
                    />
                  </Suspense>
                  <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-1.5 rounded-full border border-border/80 bg-background/85 px-2.5 py-1 font-mono text-[10px] text-muted-foreground backdrop-blur-xs">
                    <Volume2 className="size-3 text-foreground" />
                    <span>{lastNote}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 3D Grand Piano Card */}
            <Card className="overflow-hidden border-border/80 bg-card/85 lg:col-span-6">
              <CardHeader className="border-b border-border/60 pb-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <CardTitle className="flex items-center gap-2 font-heading text-lg">
                      <Piano className="size-4" />
                      3D Grand Piano (GLB)
                    </CardTitle>
                    <CardDescription className="font-mono text-[11px]">
                      CC0 Grand Piano restyled in glossy ebony &amp; ivory PBR
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="font-mono text-[10px]">
                    WEBGL 3D
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="bg-dot-matrix relative overflow-hidden rounded-xl border border-border/80 bg-background/95">
                  <Suspense
                    fallback={
                      <div className="flex h-72 w-full items-center justify-center font-mono text-xs text-muted-foreground sm:h-80">
                        Loading 3D Grand Piano...
                      </div>
                    }
                  >
                    <Piano3DScene className="h-72 w-full sm:h-80" />
                  </Suspense>
                  <div className="pointer-events-none absolute top-3 left-3 rounded-full border border-border/80 bg-background/85 px-2.5 py-1 font-mono text-[10px] text-muted-foreground backdrop-blur-xs">
                    Drag to inspect 360°
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CONTINUOUS TECH MARQUEE WITH SHADCN HOVERCARD DEEP NOTES */}
        <section aria-label="Core technologies" className="space-y-3">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="font-mono tracking-wider uppercase">
              Skills &amp; Technologies · Hover any badge for notes
            </span>
            <span className="hidden font-mono sm:inline">
              {marqueePaused ? 'Paused' : 'Streaming'}
            </span>
          </div>
          <div
            onMouseEnter={() => setMarqueePaused(true)}
            onMouseLeave={() => setMarqueePaused(false)}
            className="relative overflow-hidden rounded-2xl border border-border/70 bg-card/45 py-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
          >
            <motion.div
              animate={{ x: marqueePaused ? undefined : ['0%', '-50%'] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: 'loop',
                  duration: 28,
                  ease: 'linear',
                },
              }}
              className="flex w-max gap-3 px-4"
            >
              {[...TECH_STACK_MARQUEE, ...TECH_STACK_MARQUEE].map((item, idx) => (
                <HoverCard key={`${item.name}-${idx}`}>
                  <HoverCardTrigger
                    render={
                      <button
                        type="button"
                        className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border/75 bg-background/85 px-4 py-1.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
                      />
                    }
                  >
                    <span className="size-1.5 rounded-full bg-current" />
                    {item.name}
                  </HoverCardTrigger>
                  <HoverCardContent className="w-72 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-heading text-sm font-semibold">{item.name}</span>
                      <Badge variant="outline" className="font-mono text-[10px]">
                        Focus
                      </Badge>
                    </div>
                    <p className="text-xs leading-relaxed text-muted-foreground">{item.note}</p>
                  </HoverCardContent>
                </HoverCard>
              ))}
            </motion.div>
          </div>
        </section>

        {/* SPOTLIGHT BENTO GRID: Academic & Learning Pillars */}
        <section className="space-y-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <Badge variant="outline" className="font-mono text-[11px]">
                FOUNDATIONS &amp; LEARNING
              </Badge>
              <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                Programming, Full-Stack &amp; AI Tracks
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted-foreground">
              Hover across each card to reveal its spotlight—spanning core languages, database
              architectures, generative AI, and Azure cloud fundamentals.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {CAPABILITIES.map((cap, idx) => (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <SpotlightSurface className="h-full border border-border/75 bg-card/70 transition-colors hover:border-foreground/40">
                  <Card className="h-full border-0 bg-transparent ring-0">
                    <CardHeader>
                      <span className="font-mono text-[11px] tracking-wider text-muted-foreground">
                        {cap.eyebrow}
                      </span>
                      <CardTitle className="mt-1 font-heading text-xl font-semibold">
                        {cap.title}
                      </CardTitle>
                      <CardDescription className="text-sm leading-relaxed">
                        {cap.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-2 pt-0">
                      {cap.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="font-mono text-[11px]">
                          {tag}
                        </Badge>
                      ))}
                    </CardContent>
                  </Card>
                </SpotlightSurface>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CERTIFICATIONS SNAPSHOT + 5 ANIMATION WORLDS */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <Badge variant="outline" className="gap-1.5 font-mono text-[11px]">
              <Award className="size-3" />
              VERIFIED CREDENTIALS
            </Badge>
            <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              Certified across AI &amp; Cloud platforms
            </h2>
            <div className="space-y-2.5">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-xl border border-border/70 bg-card/65 p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-sm font-semibold">{cert.issuer}</span>
                    <Badge variant="outline" className="font-mono text-[10px]">
                      {cert.badgeCode}
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{cert.items[0]}</p>
                </div>
              ))}
            </div>
            <div className="pt-1">
              <Link
                to="/experience"
                className={cn(
                  buttonVariants({ variant: 'default', size: 'default' }),
                  'gap-2 rounded-full'
                )}
              >
                <Sparkles className="size-4" />
                View Full Credentials &amp; Timeline
              </Link>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {ANIMATION_WORLDS.map((world, idx) => (
              <motion.div
                key={world.to}
                initial={{ opacity: 0, x: 14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <Link
                  to={world.to}
                  className="group flex h-full flex-col justify-between rounded-xl border border-border/75 bg-card/75 p-4 transition-all hover:-translate-y-0.5 hover:border-foreground/50 hover:bg-card"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-foreground">
                      {world.num} / {world.name}
                    </span>
                    <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                  </div>
                  <div className="mt-3 space-y-1">
                    <div className="font-heading text-sm font-semibold text-foreground">
                      {world.style}
                    </div>
                    <p className="text-xs leading-relaxed text-muted-foreground">{world.desc}</p>
                  </div>
                </Link>
              </motion.div>
            ))}

            <Card className="flex flex-col justify-center border-dashed border-foreground/30 bg-muted/35 p-4">
              <div className="flex items-center gap-2 font-mono text-xs font-medium text-foreground">
                <Terminal className="size-4" />
                Press Ctrl / ⌘ + K anywhere
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">
                Navigate pages, inspect {PROJECTS.length} studies &amp; builds, or switch Dark /
                Light mode instantly.
              </p>
              <div className="mt-3 flex items-center gap-2 text-[11px] text-muted-foreground">
                <CheckCircle2 className="size-3.5 text-foreground" />
                <span>Open to internship opportunities</span>
              </div>
            </Card>
          </div>
        </section>

        {/* BOTTOM CTA STRIP */}
        <section className="relative overflow-hidden rounded-2xl border border-border/80 bg-gradient-to-br from-card via-card to-muted/70 p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
                <Layers className="size-4 text-foreground" />
                SEEKING INTERNSHIPS &amp; COLLABORATIVE PROJECTS
              </div>
              <h2 className="font-heading text-2xl font-bold sm:text-3xl">
                Looking for an eager CS student ready to learn &amp; ship?
              </h2>
              <p className="max-w-xl text-sm text-muted-foreground">
                Reach out directly at {PROFILE.email} or call {PROFILE.phone}.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className={cn(buttonVariants({ size: 'lg' }), 'rounded-full px-6')}
              >
                Get in Touch
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/work"
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'rounded-full px-6'
                )}
              >
                View Repository Studies
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
