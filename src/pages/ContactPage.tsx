import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Copy,
  Mail,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react'
import { InteractivePortrait } from '@/components/motion/InteractivePortrait'
import { GitHubIcon, LinkedInIcon } from '@/components/icons/BrandIcons'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { PageTransition } from '@/components/motion/MotionPrimitives'
import { PROFILE } from '@/data/portfolio'
import { cn } from '@/lib/utils'

const INQUIRY_TYPES = [
  'Software Engineering Internship',
  'Full-Stack / Web Project Collaboration',
  'Generative AI & Cloud Study Team',
  'General Networking / Opportunity',
]

const TIMELINES = ['Immediate / This Month', '1–3 Months', 'Flexible / Advisory']

export function ContactPage() {
  const [step, setStep] = useState(1)
  const [direction, setDirection] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)
  const [nowTime, setNowTime] = useState('')

  // Form fields
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0])
  const [timeline, setTimeline] = useState(TIMELINES[0])
  const [urgentAudit, setUrgentAudit] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date())
        setNowTime(formatted)
      } catch {
        setNowTime('16:20 IST')
      }
    }
    updateClock()
    const timer = window.setInterval(updateClock, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      toast.success('Copied email address', { description: PROFILE.email })
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      toast.info(PROFILE.email)
    }
  }

  const nextStep = () => {
    if (step === 1 && (!name.trim() || !email.trim())) {
      toast.error('Please enter your name and email before continuing.')
      return
    }
    setDirection(1)
    setStep((s) => Math.min(3, s + 1))
  }

  const prevStep = () => {
    setDirection(-1)
    setStep((s) => Math.max(1, s - 1))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 3) {
      nextStep()
      return
    }
    if (!message.trim()) {
      toast.error('Please share a brief note about your project or role.')
      return
    }
    setSubmitted(true)
    toast.success('Brief composed & logged!', {
      description: `Thanks ${name || 'there'} — Varun typically replies within 24h.`,
    })
  }

  const resetWizard = () => {
    setSubmitted(false)
    setStep(1)
    setDirection(1)
    setName('')
    setEmail('')
    setMessage('')
    setUrgentAudit(false)
  }

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `[${inquiryType}] Inquiry from ${name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Timeline: ${timeline}\nPriority Review: ${urgentAudit ? 'Yes' : 'No'}\n\n${message}`
  )}`

  const stepProgress = submitted ? 100 : step === 1 ? 33 : step === 2 ? 66 : 95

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
              <Mail className="size-3" />
              PAGE 05 · MULTI-STEP MORPH &amp; SVG PATH DRAW
            </Badge>
            <Badge variant="secondary" className="font-mono text-[11px]">
              Let&apos;s Collaborate
            </Badge>
          </div>
          <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-5xl">
            Start a Conversation
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Whether you&apos;re hiring for a full-stack systems role or shipping an ambitious web
            platform, use the interactive studio composer below or copy my direct address.
          </p>
        </section>

        <section className="grid gap-8 lg:grid-cols-12">
          {/* Left: BIG Interactive Portrait + Live Clock & Direct Channels */}
          <div className="space-y-5 lg:col-span-5">
            <InteractivePortrait compact />

            <Card className="relative overflow-hidden border-border/80 bg-card/80">
              {/* Rotating Orbital Rings */}
              <div
                aria-hidden
                className="pointer-events-none absolute -top-14 -right-14 size-52 opacity-30"
              >
                <motion.svg
                  viewBox="0 0 200 200"
                  className="size-full text-primary"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                >
                  <circle
                    cx="100"
                    cy="100"
                    r="82"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeDasharray="6 8"
                  />
                  <circle cx="100" cy="18" r="4" fill="currentColor" />
                </motion.svg>
              </div>

              <CardHeader>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="relative flex size-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
                    </span>
                    <span className="font-mono text-[11px] text-primary">OPEN FOR INTERNSHIPS</span>
                  </div>
                  <CardTitle className="font-heading text-xl">{PROFILE.name}</CardTitle>
                  <CardDescription className="text-xs">{PROFILE.title}</CardDescription>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background/70 px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <Clock className="size-4 text-primary" />
                    <div>
                      <div className="text-xs font-medium">{PROFILE.location}</div>
                      <div className="font-mono text-[10px] text-muted-foreground">
                        IST (UTC+05:30)
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                    {nowTime || '--:--:--'}
                  </span>
                </div>

                <a
                  href={`tel:${PROFILE.phone}`}
                  className="flex items-center justify-between rounded-xl border border-border/70 bg-background/70 px-4 py-2.5 font-mono text-xs transition-colors hover:border-foreground/40"
                >
                  <span className="inline-flex items-center gap-2 text-muted-foreground">
                    <Phone className="size-3.5 text-foreground" />
                    Phone
                  </span>
                  <span className="font-medium text-foreground">{PROFILE.phone}</span>
                </a>

                {/* Morphing Copy Button */}
                <Button
                  variant="outline"
                  onClick={copyEmail}
                  className="h-11 w-full justify-between rounded-xl px-4 font-mono text-xs"
                >
                  <span>{PROFILE.email}</span>
                  <AnimatePresence mode="wait" initial={false}>
                    {copied ? (
                      <motion.span
                        key="check"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        className="inline-flex items-center gap-1 text-primary"
                      >
                        <Check className="size-4" /> Copied
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.5, opacity: 0 }}
                        className="inline-flex items-center gap-1 text-muted-foreground"
                      >
                        <Copy className="size-3.5" /> Copy
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Button>

                <Separator />

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      buttonVariants({ variant: 'secondary', size: 'default' }),
                      'gap-2 text-xs'
                    )}
                  >
                    <GitHubIcon className="size-4" /> GitHub Profile
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className={cn(
                      buttonVariants({ variant: 'secondary', size: 'default' }),
                      'gap-2 text-xs'
                    )}
                  >
                    <LinkedInIcon className="size-4" /> LinkedIn
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right: Multi-Step Morphing Studio Inquiry Form */}
          <div className="lg:col-span-7">
            <Card className="border-border/80 bg-card/85">
              <CardHeader className="space-y-3 border-b border-border/60 pb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="font-heading text-xl">
                      Interactive Inquiry Composer
                    </CardTitle>
                    <CardDescription>
                      {submitted
                        ? 'Dispatch ready'
                        : `Step ${step} of 3 · ${
                            step === 1
                              ? 'Your Details'
                              : step === 2
                                ? 'Scope & Timeline'
                                : 'Project Brief'
                          }`}
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="font-mono text-[10px]">
                    {stepProgress}%
                  </Badge>
                </div>
                <Progress value={stepProgress} />
              </CardHeader>

              <CardContent className="pt-6">
                <AnimatePresence mode="wait" custom={direction}>
                  {submitted ? (
                    <motion.div
                      key="submitted"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center py-6 text-center"
                    >
                      {/* Animated SVG Checkmark Path Drawing */}
                      <div className="mb-4 flex size-16 items-center justify-center rounded-full border border-primary/40 bg-primary/10">
                        <svg
                          viewBox="0 0 52 52"
                          className="size-9 text-primary"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <motion.path
                            d="M14 27 L22 35 L38 17"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                          />
                        </svg>
                      </div>

                      <h3 className="font-heading text-2xl font-bold">Brief Ready to Send</h3>
                      <p className="mt-2 max-w-md text-sm text-muted-foreground">
                        Thanks <span className="font-medium text-foreground">{name}</span>! Your{' '}
                        <span className="font-medium text-foreground">{inquiryType}</span> brief has
                        been formatted. Since this is a static portfolio preview, launch your mail
                        client below or reset to try another brief.
                      </p>

                      <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <a
                          href={mailtoHref}
                          className={cn(buttonVariants({ size: 'default' }), 'gap-2 rounded-full')}
                        >
                          <Send className="size-4" />
                          Open in Email Client
                        </a>
                        <Button
                          variant="outline"
                          onClick={resetWizard}
                          className="rounded-full"
                        >
                          Compose Another
                        </Button>
                      </div>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="overflow-hidden">
                      <AnimatePresence mode="wait" custom={direction}>
                        {step === 1 && (
                          <motion.div
                            key="step-1"
                            custom={direction}
                            initial={{ opacity: 0, x: direction * 36 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: direction * -36 }}
                            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                            className="space-y-4"
                          >
                            <div className="space-y-1.5">
                              <label htmlFor="contact-name" className="text-xs font-medium">
                                Your Name
                              </label>
                              <Input
                                id="contact-name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Ada Lovelace"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <label htmlFor="contact-email" className="text-xs font-medium">
                                Email Address
                              </label>
                              <Input
                                id="contact-email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="ada@company.dev"
                              />
                            </div>
                          </motion.div>
                        )}

                        {step === 2 && (
                          <motion.div
                            key="step-2"
                            custom={direction}
                            initial={{ opacity: 0, x: direction * 36 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: direction * -36 }}
                            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                            className="space-y-4"
                          >
                            <div className="space-y-1.5">
                              <span className="text-xs font-medium">Engagement Focus</span>
                              <Select
                                value={inquiryType}
                                onValueChange={(v) => v && setInquiryType(v)}
                              >
                                <SelectTrigger className="w-full">
                                  <SelectValue>{inquiryType}</SelectValue>
                                </SelectTrigger>
                                <SelectContent>
                                  {INQUIRY_TYPES.map((t) => (
                                    <SelectItem key={t} value={t}>
                                      {t}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>

                            <div className="space-y-1.5">
                              <span className="text-xs font-medium">Target Timeline</span>
                              <Select
                                value={timeline}
                                onValueChange={(v) => v && setTimeline(v)}
                              >
                                <SelectTrigger className="w-full">
                                  <SelectValue>{timeline}</SelectValue>
                                </SelectTrigger>
                                <SelectContent>
                                  {TIMELINES.map((t) => (
                                    <SelectItem key={t} value={t}>
                                      {t}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>

                            <div className="flex items-center justify-between rounded-xl border border-border/70 bg-muted/30 px-4 py-3">
                              <div>
                                <div className="text-xs font-medium">
                                  Priority Architecture / Urgent Launch
                                </div>
                                <div className="text-[11px] text-muted-foreground">
                                  Flag for same-day technical triage
                                </div>
                              </div>
                              <Switch
                                checked={urgentAudit}
                                onCheckedChange={setUrgentAudit}
                              />
                            </div>
                          </motion.div>
                        )}

                        {step === 3 && (
                          <motion.div
                            key="step-3"
                            custom={direction}
                            initial={{ opacity: 0, x: direction * 36 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: direction * -36 }}
                            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                            className="space-y-4"
                          >
                            <div className="rounded-xl border border-border/70 bg-muted/30 p-3 text-xs">
                              <div className="flex flex-wrap items-center gap-2">
                                <Badge variant="secondary">{inquiryType}</Badge>
                                <Badge variant="outline">{timeline}</Badge>
                                {urgentAudit && (
                                  <Badge className="gap-1">
                                    <Sparkles className="size-3" /> Priority
                                  </Badge>
                                )}
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <label htmlFor="contact-message" className="text-xs font-medium">
                                Technical Context &amp; Goals
                              </label>
                              <Textarea
                                id="contact-message"
                                rows={5}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="Share stack details, product goals, or team context..."
                              />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div className="mt-6 flex items-center justify-between pt-2">
                        <Button
                          type="button"
                          variant="ghost"
                          onClick={prevStep}
                          disabled={step === 1}
                          className="gap-1.5"
                        >
                          <ArrowLeft className="size-4" />
                          Back
                        </Button>

                        {step < 3 ? (
                          <Button
                            key="wizard-next-btn"
                            type="button"
                            onClick={nextStep}
                            className="gap-1.5 rounded-full px-5"
                          >
                            Continue
                            <ArrowRight className="size-4" />
                          </Button>
                        ) : (
                          <Button
                            key="wizard-submit-btn"
                            type="submit"
                            className="gap-1.5 rounded-full px-6"
                          >
                            <Send className="size-4" />
                            Complete Brief
                          </Button>
                        )}
                      </div>
                    </form>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
