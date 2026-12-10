import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useTheme } from '@/components/theme/ThemeProvider'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import {
  Command as CommandIcon,
  Copy,
  Menu,
  Moon,
  Sun,
} from 'lucide-react'
import { toast } from 'sonner'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { PROFILE } from '@/data/portfolio'
import { NAV_ITEMS } from '@/data/navigation'
import { cn } from '@/lib/utils'

interface SiteHeaderProps {
  onOpenCommand: () => void
}

export function SiteHeader({ onOpenCommand }: SiteHeaderProps) {
  const { pathname } = useLocation()
  const { resolvedTheme, setTheme } = useTheme()
  const [mobileOpen, setMobileOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  })

  const toggleTheme = () => {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark'
    setTheme(next)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      toast.success('Email copied to clipboard', { description: PROFILE.email })
    } catch {
      toast.info(PROFILE.email)
    }
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/65">
      <motion.div
        aria-hidden
        style={{ scaleX }}
        className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-muted-foreground via-foreground to-muted-foreground"
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          to="/"
          className="group flex items-center gap-2.5 rounded-lg py-1 pr-2 outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="relative flex size-9 items-center justify-center rounded-xl border border-border/80 bg-gradient-to-br from-foreground/10 via-card to-muted shadow-xs transition-transform duration-300 group-hover:scale-105">
            <Avatar className="size-8 rounded-lg after:rounded-lg after:border-0">
              <AvatarImage
                src={PROFILE.portraitUrl}
                alt={PROFILE.name}
                className="rounded-lg object-cover object-top"
              />
              <AvatarFallback className="rounded-lg bg-foreground/10 font-heading text-xs font-bold text-foreground">
                {PROFILE.initials}
              </AvatarFallback>
            </Avatar>
            <span className="absolute -top-0.5 -right-0.5 flex size-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-foreground" />
            </span>
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-heading text-sm font-semibold tracking-tight text-foreground">
              {PROFILE.name}
            </span>
            <span className="hidden font-mono text-[10px] tracking-wider text-muted-foreground uppercase sm:inline-block">
              B.Tech CSE · Full-Stack
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-border/70 bg-muted/45 p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.to === '/' ? pathname === '/' : pathname.startsWith(item.to)
            const Icon = item.icon

            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  'relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  isActive
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-border/80 bg-background shadow-xs"
                  />
                )}
                <Icon className="relative z-10 size-3.5" />
                <span className="relative z-10">{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onOpenCommand}
                  className="hidden h-8 gap-2 rounded-full border-border/80 bg-card/60 px-3 font-mono text-xs text-muted-foreground hover:text-foreground sm:inline-flex"
                />
              }
            >
              <CommandIcon className="size-3.5" />
              <span>Command</span>
              <kbd className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-foreground">
                ⌘K
              </kbd>
            </TooltipTrigger>
            <TooltipContent>Open command palette (Ctrl/Cmd + K)</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={onOpenCommand}
                  aria-label="Open command palette"
                  className="rounded-full sm:hidden"
                />
              }
            >
              <CommandIcon className="size-4" />
            </TooltipTrigger>
            <TooltipContent>Command palette</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={toggleTheme}
                  aria-label="Toggle color theme"
                  className="relative rounded-full"
                />
              }
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={resolvedTheme === 'dark' ? 'moon' : 'sun'}
                  initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                  transition={{ duration: 0.18 }}
                  className="flex items-center justify-center"
                >
                  {resolvedTheme === 'dark' ? (
                    <Sun className="size-4" />
                  ) : (
                    <Moon className="size-4" />
                  )}
                </motion.span>
              </AnimatePresence>
            </TooltipTrigger>
            <TooltipContent>
              Switch to {resolvedTheme === 'dark' ? 'light' : 'dark'} mode
            </TooltipContent>
          </Tooltip>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label="Open navigation menu"
                  className="rounded-full md:hidden"
                />
              }
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col justify-between p-0">
              <div>
                <SheetHeader className="border-b border-border/60 p-5 text-left">
                  <SheetTitle className="font-heading text-base font-semibold">
                    {PROFILE.name}
                  </SheetTitle>
                  <SheetDescription className="font-mono text-xs">
                    {PROFILE.title}
                  </SheetDescription>
                </SheetHeader>

                <div className="flex flex-col gap-1.5 p-4">
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive =
                      item.to === '/' ? pathname === '/' : pathname.startsWith(item.to)
                    const Icon = item.icon
                    return (
                      <motion.div
                        key={item.to}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.045 }}
                      >
                        <Link
                          to={item.to}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            'flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors',
                            isActive
                              ? 'border-primary/40 bg-primary/10 text-foreground'
                              : 'border-transparent bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground'
                          )}
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon className="size-4 text-primary" />
                            {item.label}
                          </span>
                          <Badge variant="outline" className="font-mono text-[10px]">
                            {item.tag}
                          </Badge>
                        </Link>
                      </motion.div>
                    )
                  })}
                </div>
              </div>

              <div className="border-t border-border/60 p-4">
                <Button
                  variant="secondary"
                  className="w-full justify-between"
                  onClick={copyEmail}
                >
                  <span className="truncate font-mono text-xs">{PROFILE.email}</span>
                  <Copy className="size-3.5 shrink-0" />
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
