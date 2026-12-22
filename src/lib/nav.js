import {
  BookOpen,
  BrainCircuit,
  Briefcase,
  CalendarDays,
  FlaskConical,
  Gamepad2,
  House,
  IdCard,
  Layers,
  Library,
  Rocket,
  Trophy,
  UserRound,
} from 'lucide-react'

// Navigation hierarchy:
// Subjects holds its modules, labs and learning materials;
// Hackathon holds the playground and projects.
export const NAV_GROUPS = [
  { type: 'link', to: '/', label: 'Home', icon: House },
  {
    type: 'group',
    id: 'subjects',
    label: 'Subjects',
    icon: BookOpen,
    children: [
      { to: '/modules', label: 'Modules', icon: Layers },
      { to: '/labs', label: 'Labs', icon: FlaskConical },
      { to: '/subjects', label: 'Learning Materials', icon: Library },
    ],
  },
  {
    type: 'group',
    id: 'hackathon',
    label: 'Hackathon',
    icon: Trophy,
    children: [
      { to: '/playground', label: 'Playground', icon: Gamepad2 },
      { to: '/projects', label: 'Projects', icon: Rocket },
    ],
  },
  { type: 'link', to: '/hackathons', label: 'Hackathons', icon: CalendarDays },
  { type: 'link', to: '/skills', label: 'Skills', icon: BrainCircuit },
  { type: 'link', to: '/careers', label: 'Careers', icon: Briefcase },
  { type: 'link', to: '/id', label: 'ID Card', icon: IdCard },
  { type: 'link', to: '/about', label: 'About', icon: UserRound },
]

// Flat list of every page, in sidebar order.
export const NAV = NAV_GROUPS.flatMap((item) => (item.type === 'group' ? item.children : [item]))
