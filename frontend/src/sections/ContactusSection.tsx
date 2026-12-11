import { ArrowUpRight, MapPin } from 'lucide-react'
import { IDENTITY } from '../data/portfolio'
import { CONTACT_CHANNELS, SOCIAL_PROFILES } from '../data/social'
import type { Channel } from '../data/social'
import { useLanguage } from '../i18n/useLanguage'
import { ChannelIcon } from '../components/ChannelIcon'
import { ContactForm } from '../components/ContactForm'
import { FloatingPanel } from '../components/FloatingPanel'
import { Footer } from '../components/Footer'
import { RevealGroup } from '../components/Reveal'
import { TerritorySection } from '../components/TerritorySection'

function ChannelLink({ channel }: { channel: Channel }) {
  const { t } = useLanguage()
  const external = channel.href.startsWith('http')
  return (
    <a
      className="channel"
      href={channel.href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span className="channel__icon">
        <ChannelIcon kind={channel.kind} />
      </span>
      <span className="channel__text">
        <span className="channel__label">{t(channel.label)}</span>
        <span className="channel__value">{channel.value}</span>
        {channel.description && <span className="channel__description">{t(channel.description)}</span>}
      </span>
      {external && (
        <>
          <ArrowUpRight className="channel__arrow" size={16} aria-hidden="true" />
          <span className="visually-hidden">{` (${t('opens in a new tab')})`}</span>
        </>
      )}
    </a>
  )
}

/** TERRITORY 07 — CONTACTUS (contact): form, direct channels, social profiles. */
export function ContactusSection() {
  const { t } = useLanguage()
  return (
    <TerritorySection
      territory="contactus"
      title="Let's Build Something Extraordinary."
      intro="Have a project, a role or a question? Send a message and I will get back to you."
      wide
    >
      <RevealGroup className="contact-layout">
        <FloatingPanel title={t('Send a message')} className="contact-layout__form">
          <ContactForm />
        </FloatingPanel>

        <div className="contact-layout__side">
          <FloatingPanel title={t('Direct channels')}>
            <p className="panel__meta">
              <MapPin size={16} aria-hidden="true" />
              {t(IDENTITY.location)} · {IDENTITY.timezone}
            </p>
            <ul className="channel-list">
              {CONTACT_CHANNELS.map((channel) => (
                <li key={channel.kind}>
                  <ChannelLink channel={channel} />
                </li>
              ))}
            </ul>
          </FloatingPanel>

          <FloatingPanel title={t('Find me online')}>
            <ul className="channel-list channel-list--compact">
              {SOCIAL_PROFILES.map((channel) => (
                <li key={channel.kind}>
                  <ChannelLink channel={channel} />
                </li>
              ))}
            </ul>
          </FloatingPanel>
        </div>
      </RevealGroup>
      <Footer />
    </TerritorySection>
  )
}
