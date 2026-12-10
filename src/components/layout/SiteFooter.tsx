import { Link } from 'react-router-dom'
import { ArrowUpRight, Copy } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '@/components/icons/BrandIcons'
import { toast } from 'sonner'
import { Button, buttonVariants } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { PROFILE } from '@/data/portfolio'
import { NAV_ITEMS } from '@/data/navigation'
import { cn } from '@/lib/utils'

export function SiteFooter() {
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      toast.success('Copied email address', { description: PROFILE.email })
    } catch {
      toast.info(PROFILE.email)
    }
  }

  return (
    <footer className="border-t border-border/60 bg-card/35">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex size-2 rounded-full bg-primary" />
              <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
                {PROFILE.availability}
              </span>
            </div>
            <p className="font-heading text-lg font-semibold text-foreground">
              {PROFILE.name} — {PROFILE.title}
            </p>
            <p className="max-w-md text-xs text-muted-foreground">
              First-year B.Tech CSE student at Anurag University. Built with React, TypeScript,
              Three.js, Tailwind CSS v4, shadcn/ui, and Framer Motion.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" onClick={copyEmail} className="gap-1.5 font-mono text-xs">
              <Copy className="size-3.5" />
              {PROFILE.email}
            </Button>
            <Tooltip>
              <TooltipTrigger
                render={
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className={cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }))}
                  />
                }
              >
                <GitHubIcon className="size-4" />
              </TooltipTrigger>
              <TooltipContent>GitHub</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger
                render={
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className={cn(buttonVariants({ variant: 'ghost', size: 'icon-sm' }))}
                  />
                }
              >
                <LinkedInIcon className="size-4" />
              </TooltipTrigger>
              <TooltipContent>LinkedIn</TooltipContent>
            </Tooltip>
          </div>
        </div>

        <Separator className="my-6 opacity-60" />

        <div className="flex flex-col justify-between gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
              >
                <span>{item.label}</span>
                <span className="font-mono text-[10px] text-primary/80">[{item.tag}]</span>
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px]">
            <span>{PROFILE.location}</span>
            <span>·</span>
            <Link to="/contact" className="inline-flex items-center gap-0.5 text-foreground hover:text-primary">
              Start a conversation <ArrowUpRight className="size-3" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
