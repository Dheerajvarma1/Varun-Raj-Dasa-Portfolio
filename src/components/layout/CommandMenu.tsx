import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTheme } from '@/components/theme/ThemeProvider'
import { toast } from 'sonner'
import {
  Briefcase,
  Compass,
  Copy,
  FlaskConical,
  Home,
  Layers,
  Mail,
  Moon,
  Sun,
  Terminal,
} from 'lucide-react'
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command'
import { PROFILE, PROJECTS } from '@/data/portfolio'

interface CommandMenuProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommandMenu({ open, onOpenChange }: CommandMenuProps) {
  const navigate = useNavigate()
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onOpenChange])

  const goTo = (path: string) => {
    onOpenChange(false)
    navigate(path)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      toast.success('Copied email address', { description: PROFILE.email })
    } catch {
      toast.info('Email', { description: PROFILE.email })
    }
    onOpenChange(false)
  }

  const toggleTheme = () => {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    toast.success(`Switched to ${next} mode`)
    onOpenChange(false)
  }

  return (
    <CommandDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Portfolio Command Palette"
      description="Navigate pages, inspect projects, or run quick actions."
      className="sm:max-w-lg"
    >
      <Command>
        <CommandInput placeholder="Type a page, project, or action..." />
        <CommandList>
          <CommandEmpty>No matching commands found.</CommandEmpty>
          <CommandGroup heading="Pages (5 Animation Worlds)">
            <CommandItem onSelect={() => goTo('/')}>
              <Home />
              <span>Home — Monochrome 3D Stage &amp; Guitar</span>
              <CommandShortcut>G H</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => goTo('/work')}>
              <Layers />
              <span>Work — Shared-Layout Project Morphing</span>
              <CommandShortcut>G W</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => goTo('/lab')}>
              <FlaskConical />
              <span>Lab — 3D Piano, Guitar &amp; Physics</span>
              <CommandShortcut>G L</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => goTo('/experience')}>
              <Briefcase />
              <span>Experience — Scroll-Linked Timeline</span>
              <CommandShortcut>G E</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => goTo('/contact')}>
              <Mail />
              <span>Contact — Multi-Step Studio Inquiry</span>
              <CommandShortcut>G C</CommandShortcut>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Selected Projects">
            {PROJECTS.map((project) => (
              <CommandItem
                key={project.id}
                onSelect={() => goTo(`/work?project=${project.id}`)}
              >
                <Terminal />
                <span>{project.title}</span>
                <CommandShortcut>{project.category}</CommandShortcut>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Quick Actions">
            <CommandItem onSelect={toggleTheme}>
              {resolvedTheme === 'dark' ? <Sun /> : <Moon />}
              <span>Toggle {resolvedTheme === 'dark' ? 'Light' : 'Dark'} Theme</span>
              <CommandShortcut>Theme</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={copyEmail}>
              <Copy />
              <span>Copy {PROFILE.email}</span>
              <CommandShortcut>Email</CommandShortcut>
            </CommandItem>
            <CommandItem
              onSelect={() => {
                onOpenChange(false)
                window.open(PROFILE.github, '_blank', 'noopener,noreferrer')
              }}
            >
              <Compass />
              <span>Open GitHub Profile</span>
              <CommandShortcut>External</CommandShortcut>
            </CommandItem>
            <CommandItem
              onSelect={() => {
                onOpenChange(false)
                window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer')
              }}
            >
              <Compass />
              <span>Open LinkedIn Profile</span>
              <CommandShortcut>External</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  )
}
