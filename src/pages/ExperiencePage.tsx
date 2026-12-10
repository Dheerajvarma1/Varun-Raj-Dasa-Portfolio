import { useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import {
  Award,
  Briefcase,
  CheckCircle2,
  Compass,
  MapPin,
  Sparkles,
} from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Progress, ProgressLabel, ProgressValue } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { PageTransition } from '@/components/motion/MotionPrimitives'
import {
  CERTIFICATIONS,
  ENGINEERING_PRINCIPLES,
  SKILL_GROUPS,
  TIMELINE,
} from '@/data/portfolio'
import { cn } from '@/lib/utils'

function RadialGauge({ value, label }: { value: number; label: string }) {
  const radius = 34
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (value / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-2 rounded-xl border border-border/70 bg-background/70 p-3 text-center">
      <div className="relative flex size-20 items-center justify-center">
        <svg className="size-20 -rotate-90" viewBox="0 0 84 84">
          <circle
            cx="42"
            cy="42"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            className="text-muted"
          />
          <motion.circle
            cx="42"
            cy="42"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-primary"
          />
        </svg>
        <span className="absolute font-mono text-xs font-bold text-foreground">
          {value}%
        </span>
      </div>
      <span className="text-[11px] font-medium leading-tight text-muted-foreground">
        {label}
      </span>
    </div>
  )
}

export function ExperiencePage() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const [activeSkillGroup, setActiveSkillGroup] = useState(SKILL_GROUPS[0].id)

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  })

  const beamScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  })

  const badgeParallax = useTransform(scrollYProgress, [0, 1], [0, -18])

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl space-y-20 px-4 py-12 sm:px-6 md:py-16">
        {/* Header */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="gap-1.5 font-mono text-[11px]"
            >
              <Briefcase className="size-3" />
              PAGE 04 · SCROLL-LINKED CHOREOGRAPHY
            </Badge>
            <Badge variant="secondary" className="font-mono text-[11px]">
              Timeline &amp; Craft
            </Badge>
          </div>
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-5xl">
            Education, Credentials &amp; Skills
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Scroll through my Anurag University B.Tech CSE foundation, verified certifications from
            NVIDIA, Anthropic, OpenAI, and Microsoft, and interactive skill matrix.
          </p>
        </section>

        {/* Scroll-Drawn Timeline */}
        <section ref={timelineRef} className="relative">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="font-heading text-2xl font-bold tracking-tight">
              Career Milestones
            </h2>
            <motion.div style={{ y: badgeParallax }}>
              <Badge variant="outline" className="font-mono text-[11px]">
                Scroll-Linked Beam
              </Badge>
            </motion.div>
          </div>

          <div className="relative pl-7 sm:pl-10">
            {/* Background track */}
            <div
              aria-hidden
              className="absolute top-2 bottom-2 left-2.5 w-0.5 bg-border sm:left-4"
            />
            {/* Scroll-drawn animated beam */}
            <motion.div
              aria-hidden
              style={{ scaleY: beamScaleY }}
              className="absolute top-2 bottom-2 left-2.5 w-0.5 origin-top bg-gradient-to-b from-primary via-signal to-primary sm:left-4"
            />

            <div className="space-y-8">
              {TIMELINE.map((entry, idx) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative"
                >
                  {/* Animated node marker */}
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 20 }}
                    className={cn(
                      'absolute top-6 -left-[22px] flex size-4 items-center justify-center rounded-full border-2 border-primary bg-background sm:-left-[28px]',
                      idx === 0 && 'ring-4 ring-primary/20'
                    )}
                  >
                    <span className="size-1.5 rounded-full bg-primary" />
                  </motion.span>

                  <Card className="border-border/80 bg-card/80 transition-colors hover:border-primary/40">
                    <CardHeader className="pb-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge className="font-mono text-[10px]">{entry.period}</Badge>
                          <Badge variant="outline" className="font-mono text-[10px]">
                            {entry.type}
                          </Badge>
                        </div>
                        <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                          <MapPin className="size-3 text-primary" />
                          {entry.location}
                        </span>
                      </div>

                      <CardTitle className="pt-2 font-heading text-xl font-semibold">
                        {entry.role}
                      </CardTitle>
                      <CardDescription className="font-medium text-foreground/85">
                        {entry.company}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {entry.summary}
                      </p>

                      <ul className="space-y-2">
                        {entry.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2 text-xs leading-relaxed text-foreground/90 sm:text-sm"
                          >
                            <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-primary" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {entry.stack.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="font-mono text-[10px]"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Verified Certifications Grid */}
        <section className="space-y-6">
          <div className="space-y-2">
            <Badge variant="outline" className="gap-1.5 font-mono text-[11px]">
              <Award className="size-3" />
              CERTIFICATIONS &amp; LEARNING CREDENTIALS
            </Badge>
            <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              NVIDIA · Anthropic · OpenAI · Microsoft
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {CERTIFICATIONS.map((group) => (
              <Card key={group.id} className="border-border/80 bg-card/80">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="font-heading text-lg">{group.issuer}</CardTitle>
                    <Badge variant="outline" className="font-mono text-[10px]">
                      {group.badgeCode}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-foreground" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Interactive Skill Matrix (Tabs + SVG Radial Gauges + Progress Bars) */}
        <section className="space-y-6">
          <div className="space-y-2">
            <Badge variant="outline" className="gap-1.5 font-mono text-[11px] text-primary">
              <Sparkles className="size-3" />
              TECHNICAL DEPTH
            </Badge>
            <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              Interactive Capability Matrix
            </h2>
          </div>

          <Tabs
            value={activeSkillGroup}
            onValueChange={(val) => setActiveSkillGroup(val)}
            className="space-y-5"
          >
            <TabsList className="grid w-full max-w-lg grid-cols-3">
              {SKILL_GROUPS.map((group) => (
                <TabsTrigger key={group.id} value={group.id} className="text-xs sm:text-sm">
                  {group.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {SKILL_GROUPS.map((group) => (
              <TabsContent key={group.id} value={group.id}>
                <Card className="border-border/80 bg-card/75">
                  <CardHeader>
                    <CardTitle className="font-heading text-lg">{group.label}</CardTitle>
                    <CardDescription>{group.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-6 lg:grid-cols-12">
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-6 lg:grid-cols-2">
                      {group.skills.map((skill) => (
                        <RadialGauge
                          key={skill.name}
                          value={skill.level}
                          label={skill.name}
                        />
                      ))}
                    </div>

                    <div className="space-y-4 lg:col-span-6">
                      {group.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="space-y-1.5 rounded-xl border border-border/60 bg-background/60 p-3.5"
                        >
                          <Progress value={skill.level} className="gap-1.5">
                            <ProgressLabel className="font-heading text-xs font-semibold">
                              {skill.name}
                            </ProgressLabel>
                            <ProgressValue className="font-mono text-xs text-primary">
                              {() => `${skill.level}%`}
                            </ProgressValue>
                          </Progress>
                          <p className="text-[11px] text-muted-foreground">{skill.note}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        </section>

        {/* Engineering Principles Accordion */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-5">
            <Badge variant="outline" className="gap-1.5 font-mono text-[11px]">
              <Compass className="size-3 text-primary" />
              HOW I BUILD
            </Badge>
            <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              Core Engineering Principles
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              The mental models that guide architecture reviews, API contracts, and user-facing
              motion across every product.
            </p>
          </div>

          <div className="lg:col-span-7">
            <Accordion
              defaultValue={['p1']}
              className="rounded-2xl border border-border/80 bg-card/75 px-5 py-1"
            >
              {ENGINEERING_PRINCIPLES.map((item) => (
                <AccordionItem key={item.id} value={item.id}>
                  <AccordionTrigger className="font-heading text-sm font-semibold sm:text-base">
                    {item.title}
                  </AccordionTrigger>
                  <AccordionContent className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {item.content}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
