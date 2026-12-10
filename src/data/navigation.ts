import { Briefcase, Disc3, Home, Layers, Mail } from 'lucide-react'

export const NAV_ITEMS = [
  { to: '/', label: 'Home', tag: '3D Stage', icon: Home },
  { to: '/work', label: 'Work', tag: 'Morphing', icon: Layers },
  { to: '/lab', label: 'Lab', tag: '3D Sound', icon: Disc3 },
  { to: '/experience', label: 'Experience', tag: 'Scroll', icon: Briefcase },
  { to: '/contact', label: 'Contact', tag: 'Studio', icon: Mail },
] as const
