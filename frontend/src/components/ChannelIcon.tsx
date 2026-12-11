import { Mail, Phone } from 'lucide-react'
import { siFacebook, siGithub, siInstagram, siTiktok, siWhatsapp, siYoutube } from 'simple-icons'
import type { ChannelKind } from '../data/social'
import { BrandIcon } from './BrandIcon'

type Props = { kind: ChannelKind; size?: number }

/**
 * Icon for a contact channel. LinkedIn has no mark in Simple Icons (removed at
 * the brand's request) or Lucide, so it gets a plain "in" monogram rather than
 * a hand-drawn imitation of the logo.
 */
export function ChannelIcon({ kind, size = 20 }: Props) {
  switch (kind) {
    case 'email':
      return <Mail size={size} aria-hidden="true" />
    case 'phone':
      return <Phone size={size} aria-hidden="true" />
    case 'whatsapp':
      return <BrandIcon icon={siWhatsapp} size={size} />
    case 'github':
      return <BrandIcon icon={siGithub} size={size} />
    case 'facebook':
      return <BrandIcon icon={siFacebook} size={size} />
    case 'instagram':
      return <BrandIcon icon={siInstagram} size={size} />
    case 'tiktok':
      return <BrandIcon icon={siTiktok} size={size} />
    case 'youtube':
      return <BrandIcon icon={siYoutube} size={size} />
    case 'linkedin':
      return (
        <span className="monogram" style={{ width: size, height: size }} aria-hidden="true">
          in
        </span>
      )
  }
}
