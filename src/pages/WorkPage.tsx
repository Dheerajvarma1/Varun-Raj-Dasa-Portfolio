import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  FolderGit2,
  Layers,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { toast } from 'sonner'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Progress, ProgressLabel, ProgressValue } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { PageTransition } from '@/components/motion/MotionPrimitives'
import { PROJECTS, type PortfolioProject } from '@/data/portfolio'
import { cn } from '@/lib/utils'

const CATEGORIES = [
  'All',
  'Repository Study',
  'Java & OOP',
  'Spring & SQL',
  'Interactive Web',
] as const

export function WorkPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All')
  const [query, setQuery] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const activeProject = useMemo(() => {
    const projectId = searchParams.get('project')
    if (!projectId) return null
    return PROJECTS.find((p) => p.id === projectId) ?? null
  }, [searchParams])

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PROJECTS.filter((project) => {
      const matchesCat =
        selectedCategory === 'All' || project.category === selectedCategory
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.stack.some((s) => s.toLowerCase().includes(q))
      return matchesCat && matchesQuery
    })
  }, [selectedCategory, query])

  const openProject = (project: PortfolioProject) => {
    setSearchParams({ project: project.id }, { replace: true })
  }

  const closeProject = (open: boolean) => {
    if (!open && searchParams.has('project')) {
      const next = new URLSearchParams(searchParams)
      next.delete('project')
      setSearchParams(next, { replace: true })
    }
  }

  const copySnippet = async (project: PortfolioProject) => {
    try {
      await navigator.clipboard.writeText(project.demoSnippet)
      setCopiedId(project.id)
      toast.success(`Copied ${project.title} snippet`)
      setTimeout(() => setCopiedId(null), 1800)
    } catch {
      toast.info('Snippet ready to view')
    }
  }

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 md:py-16">
        {/* Header */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="gap-1.5 font-mono text-[11px]"
            >
              <Layers className="size-3" />
              PAGE 02 · SHARED-LAYOUT MORPHING
            </Badge>
            <Badge variant="secondary" className="font-mono text-[11px]">
              {PROJECTS.length} Studies &amp; Builds
            </Badge>
          </div>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="space-y-2">
              <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-5xl">
                Technical Studies &amp; Builds
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Technical studies of public open-source repositories analyzed for OOP, Spring Boot,
                and relational DB architecture (clearly marked and not presented as original authored
                works), alongside original interactive web craft.
              </p>
            </div>
          </div>
        </section>

        {/* Shared-Layout Filter Bar + Animated Search */}
        <section className="flex flex-col justify-between gap-4 rounded-2xl border border-border/70 bg-card/55 p-3 backdrop-blur-sm lg:flex-row lg:items-center">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    'relative rounded-xl px-3.5 py-1.5 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
                    active ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-primary shadow-xs"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Go, React, Redis..."
              aria-label="Search projects by title or technology"
              className="h-9 rounded-xl bg-background/80 pr-8 pl-9 text-xs"
            />
            <AnimatePresence>
              {query && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X className="size-3.5" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Morphing Card Grid */}
        <section>
          <motion.div layout className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -8 }}
                  transition={{
                    layout: { type: 'spring', stiffness: 320, damping: 28 },
                    duration: 0.25,
                  }}
                  whileHover={{ y: -4 }}
                  className="h-full"
                >
                  <Card
                    onClick={() => openProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        openProject(project)
                      }
                    }}
                    className="group flex h-full cursor-pointer flex-col justify-between border-border/75 bg-card/80 transition-colors hover:border-primary/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <div>
                      <div
                        className={cn(
                          'relative mx-4 mt-4 flex h-28 flex-col justify-between overflow-hidden rounded-xl border border-border/60 bg-gradient-to-br p-3.5',
                          project.accent
                        )}
                      >
                        <div className="flex items-center justify-between">
                          <Badge
                            variant="outline"
                            className="border-foreground/15 bg-background/75 font-mono text-[10px] backdrop-blur-xs"
                          >
                            {project.category}
                          </Badge>
                          <span className="font-mono text-[11px] font-medium text-foreground/80">
                            {project.year}
                          </span>
                        </div>
                        <div className="flex items-end justify-between gap-2">
                          <span className="font-mono text-[11px] text-foreground/80">
                            {project.metrics[0]?.label}:{' '}
                            <strong className="text-foreground">{project.metrics[0]?.value}</strong>
                          </span>
                          <span className="inline-flex size-7 items-center justify-center rounded-full bg-background/80 text-foreground transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                            <ArrowUpRight className="size-4" />
                          </span>
                        </div>
                      </div>

                      <CardHeader className="pt-4">
                        <CardTitle className="font-heading text-lg font-semibold transition-colors group-hover:text-primary">
                          {project.title}
                        </CardTitle>
                        <CardDescription className="text-xs font-medium text-foreground/80">
                          {project.subtitle}
                        </CardDescription>
                      </CardHeader>

                      <CardContent className="space-y-4">
                        <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                          {project.summary}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 4).map((tech) => (
                            <Badge
                              key={tech}
                              variant="secondary"
                              className="font-mono text-[10px]"
                            >
                              {tech}
                            </Badge>
                          ))}
                          {project.stack.length > 4 && (
                            <Badge variant="outline" className="font-mono text-[10px]">
                              +{project.stack.length - 4}
                            </Badge>
                          )}
                        </div>
                      </CardContent>
                    </div>

                    <CardFooter className="mt-4 justify-between py-3 text-xs text-muted-foreground">
                      <span className="font-mono text-[11px]">{project.kind}</span>
                      <span className="inline-flex items-center gap-1 font-medium text-primary">
                        Inspect <Sparkles className="size-3" />
                      </span>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border py-14 text-center"
            >
              <p className="font-heading text-base font-semibold">No matching projects</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Try clearing the search term or switching back to All categories.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="mt-4"
                onClick={() => {
                  setSelectedCategory('All')
                  setQuery('')
                }}
              >
                Reset Filters
              </Button>
            </motion.div>
          )}
        </section>

        {/* Interactive Case-Study Dialog */}
        <Dialog open={Boolean(activeProject)} onOpenChange={closeProject}>
          <DialogContent className="max-h-[88vh] overflow-y-auto sm:max-w-2xl">
            {activeProject && (
              <div className="space-y-5">
                <DialogHeader>
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className="font-mono text-[10px]">{activeProject.category}</Badge>
                    <Badge variant="outline" className="font-mono text-[10px]">
                      {activeProject.year}
                    </Badge>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {activeProject.role}
                    </span>
                  </div>
                  <DialogTitle className="pt-1 font-heading text-2xl font-bold">
                    {activeProject.title}
                  </DialogTitle>
                  <DialogDescription className="text-sm leading-relaxed">
                    {activeProject.summary}
                  </DialogDescription>
                </DialogHeader>

                {/* Metrics with shadcn Progress */}
                <div className="grid gap-3 rounded-xl border border-border/70 bg-muted/30 p-4 sm:grid-cols-3">
                  {activeProject.metrics.map((metric) => (
                    <Progress key={metric.label} value={metric.progress} className="gap-1.5">
                      <ProgressLabel className="text-xs text-muted-foreground">
                        {metric.label}
                      </ProgressLabel>
                      <ProgressValue className="font-mono text-xs font-semibold text-foreground">
                        {() => metric.value}
                      </ProgressValue>
                    </Progress>
                  ))}
                </div>

                {/* Code Contract Snippet */}
                <div className="overflow-hidden rounded-xl border border-border/80 bg-background">
                  <div className="flex items-center justify-between border-b border-border/60 bg-muted/40 px-3.5 py-2">
                    <span className="font-mono text-[11px] text-muted-foreground">
                      Architecture Contract Snippet
                    </span>
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => copySnippet(activeProject)}
                      className="gap-1.5 font-mono text-[11px]"
                    >
                      {copiedId === activeProject.id ? (
                        <>
                          <Check className="size-3 text-primary" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="size-3" /> Copy
                        </>
                      )}
                    </Button>
                  </div>
                  <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed text-foreground">
                    <code>{activeProject.demoSnippet}</code>
                  </pre>
                </div>

                {/* Expandable Architecture Breakdown via shadcn Accordion */}
                <Accordion defaultValue={['solution']} className="rounded-xl border border-border/70 px-4">
                  <AccordionItem value="challenge">
                    <AccordionTrigger>The Engineering Challenge</AccordionTrigger>
                    <AccordionContent className="text-xs leading-relaxed text-muted-foreground">
                      {activeProject.architecture.challenge}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="solution">
                    <AccordionTrigger>System Architecture &amp; Implementation</AccordionTrigger>
                    <AccordionContent className="text-xs leading-relaxed text-muted-foreground">
                      {activeProject.architecture.solution}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="impact">
                    <AccordionTrigger>Production Impact</AccordionTrigger>
                    <AccordionContent className="text-xs leading-relaxed text-muted-foreground">
                      {activeProject.architecture.impact}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>

                <Separator />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.stack.map((tech) => (
                      <Badge key={tech} variant="secondary" className="font-mono text-[10px]">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={activeProject.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'gap-1.5')}
                    >
                      <FolderGit2 className="size-3.5" />
                      Source
                    </a>
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className={cn(buttonVariants({ size: 'sm' }), 'gap-1.5')}
                    >
                      Live Preview
                      <ExternalLink className="size-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </PageTransition>
  )
}
