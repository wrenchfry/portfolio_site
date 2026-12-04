import { useState } from 'react'
import { sendPortfolioMessage } from '../../lib/email'
import { SectionHeading } from '../layout/SectionHeading'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Textarea } from '../ui/textarea'
import { Field, FieldGroup, FieldLabel } from '../ui/field'
import type { SiteProfile } from '../../types/portfolio'
import type { FormEvent } from 'react'

export function ContactSection({ profile }: { profile: SiteProfile }) {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [notice, setNotice] = useState<string | null>(null)
  const [isSending, setIsSending] = useState(false)
  const updateField = (field: 'name' | 'email' | 'message', value: string) => {
    setFormState((current) => ({ ...current, [field]: value }))
  }
  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSending) return
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setNotice('Please fill in all the fields before sending your message.')
      return
    }
    try {
      setIsSending(true)
      setNotice(null)
      await sendPortfolioMessage({ fromName: formState.name, replyTo: formState.email, message: formState.message })
      setFormState({ name: '', email: '', message: '' })
      setNotice('Message sent successfully.')
    } catch (error) {
      console.error('EmailJS error:', error)
      setNotice(error instanceof Error && error.message === 'The contact form is not configured yet.'
        ? 'The contact form is temporarily unavailable. Please email me directly.'
        : 'The message could not be sent right now. Please try again later.')
    } finally {
      setIsSending(false)
    }
  }
  return (
    <section className="section-shell contact-section" id="contact">
      <div className="contact-intro">
        <SectionHeading kicker="Send Message" title="Get in touch" subtitle="For opportunities, collaborations, or a good idea." />
        <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
        <dl className="contact-details"><div><dt>GitHub</dt><dd><a href={profile.githubUrl} target="_blank" rel="noreferrer">{profile.githubUrl.replace('https://', '')}</a></dd></div><div><dt>Based in</dt><dd>{profile.location}</dd></div></dl>
        <figure className="contact-messenger">
          <div className="messenger-art" role="img" aria-label="Pixel-art carrier pigeon delivering a sealed letter">
            <span className="messenger-pigeon" aria-hidden="true" />
            <img className="messenger-letter" src={`${import.meta.env.BASE_URL}pixel-envelope.png`} alt="" width="32" height="32" loading="lazy" />
          </div>
          <figcaption>Pigeon by <a href="https://kangjung.itch.io/pigeon-pixel" target="_blank" rel="noreferrer">kangjung</a>. Letter by <a href="https://opengameart.org/content/envelope" target="_blank" rel="noreferrer">AntumDeluge</a>.</figcaption>
        </figure>
      </div>
      <form className="contact-form" onSubmit={handleSubmit} aria-busy={isSending}>
        <FieldGroup>
          <Field data-disabled={isSending || undefined}><FieldLabel htmlFor="contact-name">Name</FieldLabel><Input id="contact-name" name="name" autoComplete="name" required disabled={isSending} placeholder="Your name" value={formState.name} onChange={(e) => updateField('name', e.target.value)} /></Field>
          <Field data-disabled={isSending || undefined}><FieldLabel htmlFor="contact-email">Email</FieldLabel><Input id="contact-email" name="email" type="email" autoComplete="email" required disabled={isSending} placeholder="your@email.com" value={formState.email} onChange={(e) => updateField('email', e.target.value)} /></Field>
          <Field data-disabled={isSending || undefined}><FieldLabel htmlFor="contact-message">Message</FieldLabel><Textarea id="contact-message" name="message" required disabled={isSending} rows={5} placeholder="Tell me about the project, role, or idea." value={formState.message} onChange={(e) => updateField('message', e.target.value)} /></Field>
        </FieldGroup>
        <div className="form-footer"><Button type="submit" disabled={isSending}>{isSending ? 'Sending…' : 'Send message'}</Button><p className="form-notice" role="status" aria-live="polite">{notice}</p></div>
      </form>
    </section>
  )
}
