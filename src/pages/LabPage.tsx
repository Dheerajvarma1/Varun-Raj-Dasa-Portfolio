import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity,
  Cpu,
  Database,
  Disc3,
  Globe,
  Guitar,
  Move,
  Piano,
  Play,
  RotateCcw,
  Server,
  ShieldCheck,
  Shuffle,
  Terminal as TerminalIcon,
  Volume2,
  Zap,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PageTransition } from '@/components/motion/MotionPrimitives'
import {
  GUITAR_STRINGS,
  PIANO_KEYS,
  type GuitarStringDef,
  type PianoKeyDef,
} from '@/data/instruments'
import { Guitar3DScene } from '@/components/three/Guitar3DScene'
import { PlayablePiano3D } from '@/components/three/PlayablePiano3D'
import { PROFILE } from '@/data/portfolio'
import { playGuitarString, playPianoNote } from '@/lib/audioSynth'
import { cn } from '@/lib/utils'

type ScenarioKey = 'cache-hit' | 'db-miss' | 'rate-limited' | 'ws-fanout'

interface PipelineHop {
  id: string
  label: string
  sub: string
  ms: number
  status: 'ok' | 'hit' | 'warn' | 'skip'
}

const SCENARIO_LABELS: Record<ScenarioKey, string> = {
  'cache-hit': 'GET /v1/feed · Edge + Redis Hit',
  'db-miss': 'GET /v1/analytics · Cold Postgres Query',
  'rate-limited': 'POST /v1/ingest · Rate Limit Shield (429)',
  'ws-fanout': 'WS /v1/stream · Realtime Pub/Sub Fanout',
}

const INITIAL_DECK = [
  { id: 'react', label: 'React 19 + R3F', metric: '60fps WebGL', tone: 'border-foreground/30 bg-card' },
  { id: 'edge', label: 'Hono Edge Gateway', metric: '4ms cold start', tone: 'border-foreground/20 bg-muted/45' },
  { id: 'redis', label: 'Redis Cache Cluster', metric: '1.8ms lookup', tone: 'border-foreground/25 bg-card' },
  { id: 'pg', label: 'PostgreSQL Primary', metric: 'ACID Verified', tone: 'border-foreground/15 bg-muted/35' },
]

interface TermLine {
  id: string
  prompt?: boolean
  text: string
  tone?: 'default' | 'accent' | 'muted' | 'warn'
}

const INITIAL_TERMINAL: TermLine[] = [
  { id: 'init-1', text: 'vrd-studio v3.0 — monochrome 3D & systems shell', tone: 'accent' },
  { id: 'init-2', text: 'Type "help" or click a preset command below.', tone: 'muted' },
]

const PIANO_CHORDS: { label: string; notes: string[] }[] = [
  { label: 'Cmaj9', notes: ['C4', 'E4', 'G4', 'B4', 'D5'] },
  { label: 'Am11', notes: ['A4', 'C5', 'E5', 'D4', 'G4'] },
  { label: 'Fmaj7', notes: ['F4', 'A4', 'C5', 'E5'] },
  { label: 'G13', notes: ['G4', 'B4', 'D5', 'F4', 'E5'] },
]

export function LabPage() {
  // Experiment 0: Playable 3D Piano & Guitar Studio
  const [activePianoNotes, setActivePianoNotes] = useState<Record<string, boolean>>({})
  const [lastPianoNote, setLastPianoNote] = useState('Click keys or press A S D F G H J K')
  const [guitarPlucks, setGuitarPlucks] = useState<Record<number, number>>({})
  const [lastGuitarNote, setLastGuitarNote] = useState('Click any of the 6 3D strings')
  const [guitarAutoRotate, setGuitarAutoRotate] = useState(true)

  // Experiment 1: Request Pipeline Visualizer
  const [scenario, setScenario] = useState<ScenarioKey>('cache-hit')
  const [cacheEnabled, setCacheEnabled] = useState(true)
  const [strictAuth, setStrictAuth] = useState(true)
  const [isTracing, setIsTracing] = useState(false)
  const [activeHopIdx, setActiveHopIdx] = useState<number>(-1)
  const [traceResult, setTraceResult] = useState<{ totalMs: number; hops: PipelineHop[] } | null>(null)
  const timersRef = useRef<number[]>([])

  // Experiment 2: Spring Physics Studio
  const [stiffness, setStiffness] = useState(280)
  const [damping, setDamping] = useState(18)
  const [mass, setMass] = useState(1)
  const [impulseOn, setImpulseOn] = useState(false)
  const [deck, setDeck] = useState(INITIAL_DECK)
  const arenaRef = useRef<HTMLDivElement>(null)

  // Experiment 3: Interactive Terminal
  const [termInput, setTermInput] = useState('')
  const [termLines, setTermLines] = useState<TermLine[]>(INITIAL_TERMINAL)

  useEffect(() => {
    return () => {
      timersRef.current.forEach((t) => window.clearTimeout(t))
    }
  }, [])

  const triggerPianoKey = (key: PianoKeyDef) => {
    setLastPianoNote(`${key.note} (${key.freq.toFixed(1)} Hz)`)
    setActivePianoNotes((prev) => ({ ...prev, [key.note]: true }))
    const id = window.setTimeout(() => {
      setActivePianoNotes((prev) => ({ ...prev, [key.note]: false }))
    }, 340)
    timersRef.current.push(id)
  }

  const playPianoChord = (chord: { label: string; notes: string[] }) => {
    setLastPianoNote(`Chord: ${chord.label}`)
    chord.notes.forEach((noteName, i) => {
      const def = PIANO_KEYS.find((k) => k.note === noteName)
      if (!def) return
      const id = window.setTimeout(() => {
        playPianoNote(def.freq, 1.4)
        triggerPianoKey(def)
      }, i * 65)
      timersRef.current.push(id)
    })
  }

  const handleGuitarPluck = (def: GuitarStringDef) => {
    setGuitarPlucks((prev) => ({ ...prev, [def.index]: performance.now() }))
    setLastGuitarNote(`String ${def.name} (${def.freq.toFixed(1)} Hz)`)
  }

  const strumGuitarPattern = (label: string, indices: number[]) => {
    setLastGuitarNote(`Strumming ${label}`)
    indices.forEach((strIdx, stepIdx) => {
      const def = GUITAR_STRINGS[strIdx]
      if (!def) return
      const id = window.setTimeout(() => {
        playGuitarString(def.freq, 1.8)
        setGuitarPlucks((prev) => ({ ...prev, [def.index]: performance.now() }))
      }, stepIdx * 60)
      timersRef.current.push(id)
    })
  }

  const buildHops = (): PipelineHop[] => {
    const authMs = strictAuth ? 4 : 1
    if (scenario === 'rate-limited') {
      return [
        { id: 'client', label: 'Client', sub: 'TLS 1.3', ms: 2, status: 'ok' },
        { id: 'edge', label: 'Edge CDN', sub: 'WAF Check', ms: 2, status: 'ok' },
        { id: 'gateway', label: 'Gateway', sub: '429 Blocked', ms: 2, status: 'warn' },
        { id: 'redis', label: 'Redis', sub: 'Token Empty', ms: 1, status: 'warn' },
        { id: 'db', label: 'Postgres', sub: 'Protected', ms: 0, status: 'skip' },
      ]
    }
    if (scenario === 'cache-hit' && cacheEnabled) {
      return [
        { id: 'client', label: 'Client', sub: 'HTTP/3', ms: 3, status: 'ok' },
        { id: 'edge', label: 'Edge CDN', sub: 'Verified', ms: 3, status: 'ok' },
        { id: 'gateway', label: 'Gateway', sub: strictAuth ? 'JWT OK' : 'Fast Path', ms: authMs, status: 'ok' },
        { id: 'redis', label: 'Redis', sub: 'Cache HIT', ms: 2, status: 'hit' },
        { id: 'db', label: 'Postgres', sub: 'Bypassed', ms: 0, status: 'skip' },
      ]
    }
    if (scenario === 'ws-fanout') {
      return [
        { id: 'client', label: 'Client', sub: 'WS Frame', ms: 2, status: 'ok' },
        { id: 'edge', label: 'Edge Pop', sub: 'Upgrade', ms: 4, status: 'ok' },
        { id: 'gateway', label: 'Go Hub', sub: 'Broadcast', ms: authMs + 3, status: 'ok' },
        { id: 'redis', label: 'Pub/Sub', sub: 'Fanout', ms: 4, status: 'hit' },
        { id: 'db', label: 'ClickHouse', sub: 'Async Log', ms: 6, status: 'ok' },
      ]
    }
    return [
      { id: 'client', label: 'Client', sub: 'HTTPS', ms: 4, status: 'ok' },
      { id: 'edge', label: 'Edge CDN', sub: 'Forward', ms: 5, status: 'ok' },
      { id: 'gateway', label: 'API Node', sub: strictAuth ? 'RBAC OK' : 'Open', ms: authMs + 4, status: 'ok' },
      { id: 'redis', label: 'Redis', sub: cacheEnabled ? 'Cache MISS' : 'Disabled', ms: cacheEnabled ? 2 : 0, status: cacheEnabled ? 'warn' : 'skip' },
      { id: 'db', label: 'Postgres', sub: 'Index Scan', ms: 34, status: 'hit' },
    ]
  }

  const runTrace = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t))
    timersRef.current = []

    const hops = buildHops()
    setIsTracing(true)
    setActiveHopIdx(0)
    setTraceResult(null)

    hops.forEach((_, idx) => {
      const id = window.setTimeout(() => {
        setActiveHopIdx(idx)
        if (idx === hops.length - 1) {
          const totalMs = hops.reduce((acc, h) => acc + h.ms, 0)
          setTraceResult({ totalMs, hops })
          setIsTracing(false)
        }
      }, idx * 320)
      timersRef.current.push(id)
    })
  }

  const shuffleDeck = () => {
    setDeck((prev) => {
      const next = [...prev]
      for (let i = next.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[next[i], next[j]] = [next[j], next[i]]
      }
      return next
    })
  }

  const runCommand = (raw: string) => {
    const cmd = raw.trim()
    if (!cmd) return
    const nowId = `${Date.now()}-${Math.random()}`

    if (cmd === 'clear') {
      setTermLines(INITIAL_TERMINAL)
      setTermInput('')
      return
    }

    const responses: Record<string, { text: string; tone?: TermLine['tone'] }[]> = {
      help: [
        { text: 'Commands: whoami | stack --inspect | ping --edge | projects --top | clear', tone: 'muted' },
      ],
      whoami: [
        { text: `${PROFILE.name} — ${PROFILE.title}`, tone: 'accent' },
        { text: `Anurag University · ${PROFILE.location} | ${PROFILE.email} | ${PROFILE.phone}` },
      ],
      'stack --inspect': [
        { text: 'languages: Java, Python, C++, HTML, CSS (+ React/TypeScript/Three.js UI)' },
        { text: 'ai/cloud : NVIDIA NCA-GENL & NCA-AMAD · Claude Academy · OpenAI · Azure AZ-900 / AI-901', tone: 'accent' },
      ],
      'ping --edge': [
        { text: 'PING studio-hyd-01: 64 bytes icmp_seq=1 ttl=57 time=11.4 ms', tone: 'accent' },
        { text: 'PING studio-hyd-01: 64 bytes icmp_seq=2 ttl=57 time=10.8 ms', tone: 'accent' },
      ],
      'projects --top': [
        { text: '1. Library Management System   [Technical Study · Java, JDBC, Derby]' },
        { text: '2. E-Commerce Web Application  [Technical Study · Spring Boot, JPA, PostgreSQL]' },
        { text: '3. SmartMart Full-Stack App    [Technical Study · Angular, Spring Boot, Hibernate]' },
        { text: '4. 3D Music Portfolio          [Original Build · React, Three.js, shadcn/ui]' },
      ],
    }

    const out = responses[cmd] ?? [
      { text: `command not found: ${cmd}. Try "help".`, tone: 'warn' as const },
    ]

    setTermLines((prev) => [
      ...prev,
      { id: `${nowId}-cmd`, prompt: true, text: cmd },
      ...out.map((line, i) => ({ id: `${nowId}-out-${i}`, ...line })),
    ])
    setTermInput('')
  }

  const previewHops = buildHops()

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 md:py-16">
        {/* Header */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="gap-1.5 font-mono text-[11px]">
              <Disc3 className="size-3" />
              PAGE 03 · 3D INSTRUMENTS, AUDIO &amp; SYSTEMS LAB
            </Badge>
            <Badge variant="secondary" className="font-mono text-[11px]">
              Interactive WebGL + Web Audio
            </Badge>
          </div>
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-5xl">
            3D Instruments &amp; Systems Lab
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Play the interactive 3D piano keybed and pluck 3D guitar strings in pure monochrome, or
            test live API routing, spring physics, and shell diagnostics.
          </p>
        </section>

        {/* Interactive Lab Tabs */}
        <Tabs defaultValue="instruments" className="space-y-6">
          <TabsList className="grid w-full max-w-2xl grid-cols-2 sm:grid-cols-4">
            <TabsTrigger value="instruments" className="gap-1.5 text-xs sm:text-sm">
              <Piano className="size-3.5" />
              3D Instruments
            </TabsTrigger>
            <TabsTrigger value="pipeline" className="gap-1.5 text-xs sm:text-sm">
              <Activity className="size-3.5" />
              API Pipeline
            </TabsTrigger>
            <TabsTrigger value="physics" className="gap-1.5 text-xs sm:text-sm">
              <Move className="size-3.5" />
              Spring Physics
            </TabsTrigger>
            <TabsTrigger value="shell" className="gap-1.5 text-xs sm:text-sm">
              <TerminalIcon className="size-3.5" />
              Dev Shell
            </TabsTrigger>
          </TabsList>

          {/* TAB 1: Interactive 3D Piano & Guitar Studio */}
          <TabsContent value="instruments" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Playable 3D Piano Keybed */}
              <Card className="border-border/80 bg-card/85 lg:col-span-7">
                <CardHeader className="border-b border-border/60 pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <CardTitle className="flex items-center gap-2 font-heading text-lg">
                        <Piano className="size-4" />
                        Interactive 3D Grand Keybed
                      </CardTitle>
                      <CardDescription>
                        Click ivory/ebony 3D keys or press keyboard keys A–L (W, E, T, Y, U for
                        sharps).
                      </CardDescription>
                    </div>
                    <Badge variant="outline" className="gap-1.5 font-mono text-[10px]">
                      <Volume2 className="size-3" />
                      {lastPianoNote}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  <div className="bg-dot-matrix overflow-hidden rounded-xl border border-border/80 bg-background/95">
                    <PlayablePiano3D
                      activeNotes={activePianoNotes}
                      onPlayKey={triggerPianoKey}
                      className="h-72 w-full sm:h-80"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[11px] text-muted-foreground">
                      Trigger cascading 3D chord arpeggios:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {PIANO_CHORDS.map((chord) => (
                        <Button
                          key={chord.label}
                          size="xs"
                          variant="secondary"
                          onClick={() => playPianoChord(chord)}
                          className="font-mono text-xs"
                        >
                          {chord.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Interactive 3D Guitar */}
              <Card className="border-border/80 bg-card/85 lg:col-span-5">
                <CardHeader className="border-b border-border/60 pb-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <CardTitle className="flex items-center gap-2 font-heading text-lg">
                        <Guitar className="size-4" />
                        3D Cutaway Guitar
                      </CardTitle>
                      <CardDescription>
                        Pluck individual strings or drag to rotate 360°.
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-muted-foreground">Orbit</span>
                      <Switch
                        size="sm"
                        checked={guitarAutoRotate}
                        onCheckedChange={setGuitarAutoRotate}
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  <div className="bg-dot-matrix relative overflow-hidden rounded-xl border border-border/80 bg-background/95">
                    <Guitar3DScene
                      pluckedTimestamps={guitarPlucks}
                      onPluckString={handleGuitarPluck}
                      autoRotate={guitarAutoRotate}
                      className="h-72 w-full sm:h-80"
                    />
                    <div className="pointer-events-none absolute top-3 left-3 rounded-full border border-border/80 bg-background/85 px-2.5 py-1 font-mono text-[10px] text-muted-foreground">
                      {lastGuitarNote}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <Button
                      size="xs"
                      variant="secondary"
                      onClick={() => strumGuitarPattern('Em Open', [0, 1, 2, 3, 4, 5])}
                      className="font-mono text-xs"
                    >
                      Strum Em
                    </Button>
                    <Button
                      size="xs"
                      variant="secondary"
                      onClick={() => strumGuitarPattern('Am Arpeggio', [1, 2, 3, 4, 5])}
                      className="font-mono text-xs"
                    >
                      Pick Am
                    </Button>
                    <Button
                      size="xs"
                      variant="outline"
                      onClick={() => strumGuitarPattern('Bass Walk', [0, 1, 2, 3])}
                      className="font-mono text-xs"
                    >
                      Low E–G
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* TAB 2: Distributed Request Flow Visualizer */}
          <TabsContent value="pipeline" className="space-y-6">
            <Card className="border-border/80 bg-card/80 backdrop-blur-sm">
              <CardHeader className="border-b border-border/60 pb-4">
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                  <div>
                    <CardTitle className="font-heading text-xl">
                      Distributed Request Trace Simulator
                    </CardTitle>
                    <CardDescription>
                      Dispatch an animated request packet across edge CDN, API gateway, Redis, and
                      PostgreSQL.
                    </CardDescription>
                  </div>
                  <Button onClick={runTrace} disabled={isTracing} className="gap-2 rounded-full">
                    <Play className="size-3.5" />
                    {isTracing ? 'Tracing Packet...' : 'Dispatch Request'}
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="space-y-6 pt-5">
                <div className="grid gap-4 rounded-xl border border-border/70 bg-muted/35 p-4 md:grid-cols-3">
                  <div className="space-y-1.5">
                    <span className="font-mono text-[11px] text-muted-foreground uppercase">
                      Traffic Scenario
                    </span>
                    <Select
                      value={scenario}
                      onValueChange={(v) => setScenario(v as ScenarioKey)}
                    >
                      <SelectTrigger className="w-full bg-background">
                        <SelectValue>{SCENARIO_LABELS[scenario]}</SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cache-hit">{SCENARIO_LABELS['cache-hit']}</SelectItem>
                        <SelectItem value="db-miss">{SCENARIO_LABELS['db-miss']}</SelectItem>
                        <SelectItem value="rate-limited">{SCENARIO_LABELS['rate-limited']}</SelectItem>
                        <SelectItem value="ws-fanout">{SCENARIO_LABELS['ws-fanout']}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-border/60 bg-background/70 px-3.5 py-2.5">
                    <div>
                      <div className="text-xs font-medium">Redis Read-Through Cache</div>
                      <div className="font-mono text-[10px] text-muted-foreground">
                        Sub-2ms hot key lookup
                      </div>
                    </div>
                    <Switch checked={cacheEnabled} onCheckedChange={setCacheEnabled} />
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-border/60 bg-background/70 px-3.5 py-2.5">
                    <div>
                      <div className="text-xs font-medium">Strict JWT / RBAC Guard</div>
                      <div className="font-mono text-[10px] text-muted-foreground">
                        Verify token signature at edge
                      </div>
                    </div>
                    <Switch checked={strictAuth} onCheckedChange={setStrictAuth} />
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-2xl border border-border/70 bg-background/80 p-5 sm:p-8">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-5 sm:gap-3">
                    {previewHops.map((hop, idx) => {
                      const isCurrent = activeHopIdx === idx
                      const isVisited = activeHopIdx >= idx
                      const Icon =
                        idx === 0
                          ? Globe
                          : idx === 1
                            ? Zap
                            : idx === 2
                              ? ShieldCheck
                              : idx === 3
                                ? Server
                                : Database

                      return (
                        <div key={hop.id} className="relative flex flex-col items-center">
                          {idx < previewHops.length - 1 && (
                            <div
                              aria-hidden
                              className="hidden sm:block absolute top-7 left-[60%] h-0.5 w-[80%] bg-border"
                            >
                              {isVisited && activeHopIdx > idx && (
                                <motion.div
                                  initial={{ scaleX: 0 }}
                                  animate={{ scaleX: 1 }}
                                  transition={{ duration: 0.28 }}
                                  className="h-full origin-left bg-foreground"
                                />
                              )}
                            </div>
                          )}

                          <motion.div
                            animate={{
                              scale: isCurrent ? 1.12 : 1,
                              borderColor: isVisited
                                ? hop.status === 'skip'
                                  ? 'var(--border)'
                                  : 'var(--foreground)'
                                : 'var(--border)',
                            }}
                            transition={{ type: 'spring', stiffness: 360, damping: 22 }}
                            className={cn(
                              'relative z-10 flex size-14 items-center justify-center rounded-2xl border-2 bg-card shadow-sm',
                              isVisited && hop.status === 'hit' && 'bg-foreground text-background',
                              isVisited && hop.status === 'warn' && 'border-dashed bg-muted text-foreground',
                              isVisited && hop.status === 'skip' && 'opacity-45'
                            )}
                          >
                            <Icon className="size-5" />
                            {isCurrent && (
                              <motion.span
                                layoutId="packet-ring"
                                initial={{ scale: 0.8, opacity: 0.9 }}
                                animate={{ scale: 1.45, opacity: 0 }}
                                transition={{ duration: 0.55, repeat: Infinity }}
                                className="absolute inset-0 rounded-2xl border-2 border-foreground"
                              />
                            )}
                          </motion.div>

                          <div className="mt-2.5 text-center">
                            <div className="font-heading text-xs font-semibold">{hop.label}</div>
                            <div className="font-mono text-[10px] text-muted-foreground">
                              {hop.sub}
                            </div>
                            <Badge variant="outline" className="mt-1.5 font-mono text-[10px]">
                              {hop.ms} ms
                            </Badge>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    {traceResult ? (
                      <motion.div
                        key="result"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-foreground/30 bg-muted/45 px-4 py-3 text-xs"
                      >
                        <div className="flex items-center gap-2 font-mono">
                          <Cpu className="size-4 text-foreground" />
                          <span>
                            Trace complete · End-to-end latency:{' '}
                            <strong className="text-foreground">{traceResult.totalMs} ms</strong>
                          </span>
                        </div>
                        <Badge variant="outline" className="font-mono text-[10px]">
                          {scenario === 'rate-limited' ? 'HTTP 429' : 'HTTP 200 OK'}
                        </Badge>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="idle"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-6 rounded-xl border border-dashed border-border px-4 py-3 text-center font-mono text-xs text-muted-foreground"
                      >
                        {isTracing
                          ? 'Streaming spans across network topology...'
                          : 'Click "Dispatch Request" to animate a live request trace.'}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAB 3: Spring Physics & Draggable Node Studio */}
          <TabsContent value="physics" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-12">
              <Card className="border-border/80 bg-card/80 lg:col-span-5">
                <CardHeader>
                  <CardTitle className="font-heading text-lg">Spring Parameter Controls</CardTitle>
                  <CardDescription>
                    Adjust real-time physics constants driving the arena and layout deck.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium">Stiffness</span>
                      <span className="font-mono text-foreground">{stiffness}</span>
                    </div>
                    <Slider
                      value={[stiffness]}
                      min={60}
                      max={600}
                      step={10}
                      onValueChange={(v) => setStiffness(Array.isArray(v) ? v[0] : v)}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium">Damping</span>
                      <span className="font-mono text-foreground">{damping}</span>
                    </div>
                    <Slider
                      value={[damping]}
                      min={4}
                      max={50}
                      step={1}
                      onValueChange={(v) => setDamping(Array.isArray(v) ? v[0] : v)}
                    />
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium">Mass</span>
                      <span className="font-mono text-foreground">{mass.toFixed(1)} kg</span>
                    </div>
                    <Slider
                      value={[mass]}
                      min={0.4}
                      max={3.0}
                      step={0.1}
                      onValueChange={(v) => setMass(Array.isArray(v) ? v[0] : v)}
                    />
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    <Button
                      size="sm"
                      onClick={() => setImpulseOn((s) => !s)}
                      className="gap-1.5"
                    >
                      <Zap className="size-3.5" />
                      Trigger Impulse
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={shuffleDeck}
                      className="gap-1.5"
                    >
                      <Shuffle className="size-3.5" />
                      Reorder Stack
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => {
                        setStiffness(280)
                        setDamping(18)
                        setMass(1)
                      }}
                      className="gap-1.5"
                    >
                      <RotateCcw className="size-3.5" />
                      Reset
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-6 lg:col-span-7">
                <Card className="border-border/80 bg-card/80">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="font-heading text-base">
                        Interactive Draggable Physics Node
                      </CardTitle>
                      <Badge variant="outline" className="font-mono text-[10px]">
                        Grab &amp; Toss
                      </Badge>
                    </div>
                    <CardDescription className="text-xs">
                      Drag the node around the dotted plane or click Trigger Impulse.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div
                      ref={arenaRef}
                      className="bg-dot-matrix relative flex h-52 items-center justify-center overflow-hidden rounded-xl border border-border/70 bg-background/85"
                    >
                      <motion.div
                        drag
                        dragConstraints={arenaRef}
                        dragElastic={0.22}
                        dragSnapToOrigin
                        dragTransition={{ bounceStiffness: stiffness, bounceDamping: damping }}
                        animate={{
                          scale: impulseOn ? 1.18 : 1,
                          rotate: impulseOn ? 12 : 0,
                        }}
                        transition={{ type: 'spring', stiffness, damping, mass }}
                        whileDrag={{ scale: 1.08, cursor: 'grabbing' }}
                        className="flex cursor-grab items-center gap-2.5 rounded-2xl border border-foreground/40 bg-card px-5 py-3 shadow-lg select-none"
                      >
                        <span className="size-2.5 rounded-full bg-foreground" />
                        <div className="text-left">
                          <div className="font-heading text-xs font-semibold">Spring Node</div>
                          <div className="font-mono text-[10px] text-muted-foreground">
                            k={stiffness} · c={damping} · m={mass.toFixed(1)}
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {deck.map((card) => (
                    <motion.div
                      key={card.id}
                      layout
                      transition={{ type: 'spring', stiffness, damping, mass }}
                      className={cn(
                        'flex items-center justify-between rounded-xl border px-4 py-3',
                        card.tone
                      )}
                    >
                      <span className="font-heading text-sm font-semibold">{card.label}</span>
                      <span className="font-mono text-xs text-muted-foreground">{card.metric}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          {/* TAB 4: Interactive Developer Shell */}
          <TabsContent value="shell">
            <Card className="border-border/80 bg-card/85">
              <CardHeader className="border-b border-border/60 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <CardTitle className="font-heading text-lg">
                      Interactive Engineering Shell
                    </CardTitle>
                    <CardDescription>
                      Run diagnostic commands or click presets to inspect Varun&apos;s stack.
                    </CardDescription>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {['whoami', 'stack --inspect', 'ping --edge', 'projects --top', 'clear'].map(
                      (preset) => (
                        <Button
                          key={preset}
                          variant="secondary"
                          size="xs"
                          onClick={() => runCommand(preset)}
                          className="font-mono text-[11px]"
                        >
                          {preset}
                        </Button>
                      )
                    )}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4 pt-4">
                <ScrollArea className="h-64 rounded-xl border border-border/80 bg-background p-4 font-mono text-xs">
                  <div className="space-y-1.5">
                    <AnimatePresence initial={false}>
                      {termLines.map((line) => (
                        <motion.div
                          key={line.id}
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.18 }}
                          className={cn(
                            'leading-relaxed',
                            line.tone === 'accent' && 'font-semibold text-foreground',
                            line.tone === 'muted' && 'text-muted-foreground',
                            line.tone === 'warn' && 'underline decoration-dashed text-foreground'
                          )}
                        >
                          {line.prompt ? (
                            <span>
                              <span className="font-semibold text-foreground">varun@studio</span>
                              <span className="text-muted-foreground">:~$ </span>
                              <span className="text-foreground">{line.text}</span>
                            </span>
                          ) : (
                            line.text
                          )}
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </ScrollArea>

                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    runCommand(termInput)
                  }}
                  className="flex gap-2"
                >
                  <Input
                    value={termInput}
                    onChange={(e) => setTermInput(e.target.value)}
                    placeholder='Type a command (e.g. "stack --inspect" or "help")...'
                    className="font-mono text-xs"
                  />
                  <Button type="submit" size="sm">
                    Run
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </PageTransition>
  )
}
