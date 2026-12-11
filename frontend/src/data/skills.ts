import type { LucideIcon } from 'lucide-react'
import {
  Bot, Brain, Cable, CircuitBoard, Cpu, Handshake, HardDrive, Network, Puzzle, Server, ShieldCheck,
  ShieldHalf, Sparkles, TerminalSquare, User, Users, Wrench, Zap,
} from 'lucide-react'
import type { SimpleIcon } from 'simple-icons'
import {
  siAndroidstudio, siArchlinux, siBootstrap, siClaude, siCss, siDjango, siDocker, siExpo, siExpress, siFigma,
  siFramer, siGit,
  siGithub, siHtml5, siJavascript, siLinux, siModelcontextprotocol, siMongodb, siNextdotjs, siNodedotjs, siPostgresql,
  siPython, siReact, siSupabase, siTailwindcss, siTypescript, siZsh,
} from 'simple-icons'

/**
 * The technical stack, by category. The brief's lists (Frontend, Backend,
 * Databases, Additional) are authoritative; the remaining real skills from the
 * previous site are kept in their own categories rather than dropped.
 *
 * Deliberately no proficiency percentages: a bar at "85%" claims a precision
 * nobody can back up (ECC frontend-design-direction; the brief forbids them).
 */
export type Skill = {
  name: string
  /** Official brand mark where Simple Icons has one… */
  brand?: SimpleIcon
  /** …otherwise a neutral Lucide glyph. */
  glyph?: LucideIcon
}

export type SkillCategory = {
  id: string
  label: string
  description: string
  skills: readonly Skill[]
}

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    description: 'Interfaces and the browser.',
    skills: [
      { name: 'HTML5', brand: siHtml5 },
      { name: 'CSS3', brand: siCss },
      { name: 'JavaScript', brand: siJavascript },
      { name: 'TypeScript', brand: siTypescript },
      { name: 'React', brand: siReact },
      // React Native's official mark is the React atom.
      { name: 'React Native', brand: siReact },
      { name: 'Next.js', brand: siNextdotjs },
      { name: 'Bootstrap', brand: siBootstrap },
      { name: 'Tailwind CSS', brand: siTailwindcss },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    description: 'Servers, APIs and business logic.',
    skills: [
      { name: 'Python', brand: siPython },
      { name: 'Django', brand: siDjango },
      { name: 'Django REST Framework', brand: siDjango },
      { name: 'Node.js', brand: siNodedotjs },
      { name: 'Express.js', brand: siExpress },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    description: 'Where the data lives.',
    skills: [
      { name: 'PostgreSQL', brand: siPostgresql },
      { name: 'MongoDB', brand: siMongodb },
      { name: 'Supabase', brand: siSupabase },
    ],
  },
  {
    id: 'additional',
    label: 'Additional',
    description: 'Tooling, design and infrastructure.',
    skills: [
      { name: 'REST APIs', glyph: Cable },
      { name: 'Git', brand: siGit },
      { name: 'GitHub', brand: siGithub },
      { name: 'Docker', brand: siDocker },
      { name: 'Linux', brand: siLinux },
      { name: 'Arch Linux', brand: siArchlinux },
      { name: 'Zsh', brand: siZsh },
      { name: 'WSL2', glyph: TerminalSquare },
      { name: 'Virtualisation', glyph: Server },
      { name: 'Framer', brand: siFramer },
      { name: 'Figma', brand: siFigma },
      { name: 'Expo', brand: siExpo },
      { name: 'Android Studio', brand: siAndroidstudio },
      { name: 'Claude', brand: siClaude },
      // No ChatGPT/OpenAI mark in Simple Icons (removed at the brand's request),
      // so a neutral glyph stands in rather than a hand-drawn imitation.
      { name: 'ChatGPT', glyph: Sparkles },
      { name: 'MCP Servers', brand: siModelcontextprotocol },
    ],
  },
  {
    id: 'it-support',
    label: 'IT Support',
    description: 'Keeping machines, networks and systems healthy and secure.',
    skills: [
      { name: 'Networking', glyph: Network },
      { name: 'Cybersecurity', glyph: ShieldCheck },
      { name: 'Computer Maintenance', glyph: Cpu },
      { name: 'Hardware Maintenance', glyph: HardDrive },
      { name: 'PC Assembly', glyph: CircuitBoard },
      { name: 'Windows 11 Hardening', glyph: ShieldHalf },
      { name: 'Blue Team Specialist', glyph: ShieldCheck },
      { name: 'Troubleshooting', glyph: Wrench },
      { name: 'AI assistants', glyph: Bot },
    ],
  },
  {
    id: 'soft',
    label: 'Soft Skills',
    description: 'How I work with problems and people.',
    skills: [
      { name: 'Resilience', glyph: Zap },
      { name: 'Critical thinking', glyph: Brain },
      { name: 'Problem-solving', glyph: Puzzle },
      { name: 'Solo work', glyph: User },
      { name: 'Team work', glyph: Users },
      { name: 'Bilingual FR / EN', glyph: Handshake },
    ],
  },
]
