/**
 * Contact channels and social profiles — the previous site's exact links.
 * `kind` picks the icon; it never changes a URL.
 */
export type ChannelKind =
  | 'email' | 'phone' | 'whatsapp' | 'linkedin' | 'github'
  | 'facebook' | 'instagram' | 'tiktok' | 'youtube'

export type Channel = {
  kind: ChannelKind
  label: string
  value: string
  href: string
  description?: string
}

export const CONTACT_CHANNELS: readonly Channel[] = [
  { kind: 'email', label: 'Email', value: 'yannzakpa@gmail.com', href: 'mailto:yannzakpa@gmail.com' },
  { kind: 'phone', label: 'Phone', value: '+225 07 09 39 08 45', href: 'tel:+2250709390845' },
  { kind: 'whatsapp', label: 'WhatsApp', value: '+225 07 09 39 08 45', href: 'https://wa.me/2250709390845' },
  { kind: 'linkedin', label: 'LinkedIn', value: 'in/mali01001110', href: 'https://www.linkedin.com/in/mali01001110/' },
  { kind: 'github', label: 'GitHub', value: 'mali01001110', href: 'https://github.com/mali01001110' },
]

export const SOCIAL_PROFILES: readonly Channel[] = [
  {
    kind: 'facebook',
    label: 'Facebook',
    value: 'mali01001110',
    href: 'https://www.facebook.com/mali01001110',
    description: 'Follow my Facebook page',
  },
  {
    kind: 'instagram',
    label: 'Instagram',
    value: '@mali01001110',
    href: 'https://www.instagram.com/mali01001110',
    description: 'Follow my Instagram profile',
  },
  {
    kind: 'tiktok',
    label: 'TikTok',
    value: '@mali01001110',
    href: 'https://www.tiktok.com/@mali01001110',
    description: 'Check out my TikTok videos',
  },
  {
    kind: 'youtube',
    label: 'YouTube',
    value: '@devvtv_dot_cs',
    href: 'https://www.youtube.com/@devvtv_dot_cs',
  },
]

export const GITHUB_PROFILE = 'https://github.com/mali01001110'
