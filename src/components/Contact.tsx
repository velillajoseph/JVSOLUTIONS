import { Clock01Icon, GlobalIcon, Mail01Icon } from '@hugeicons/core-free-icons'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { useRef, useState, type FormEvent } from 'react'
import { GlassButton } from '@/components/liquid-glass'
import { GlassInput, GlassInputError } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { toast } from '@/components/liquid-glass/glass-toast'
import { WEB3FORMS_ACCESS_KEY } from '@/config'
import { SITE, TOPICS } from '@/content'
import { Icon } from './Icon'
import { SectionHeading } from './SectionHeading'

const labelClass = 'mb-2 block text-sm font-medium text-white/80'

async function deliver(data: FormData, topicLabel: string) {
  const name = String(data.get('name') ?? '')
  const email = String(data.get('email') ?? '')
  const company = String(data.get('company') ?? '')
  const message = String(data.get('message') ?? '')

  if (!WEB3FORMS_ACCESS_KEY) {
    // No form service configured yet: hand the message to the visitor's email app.
    const body = `${message}\n\n—\nName: ${name}\nEmail: ${email}${company ? `\nOrganization: ${company}` : ''}\nTopic: ${topicLabel}`
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Consultation request: ${topicLabel}`)}&body=${encodeURIComponent(body)}`
    return 'mailto' as const
  }

  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `New inquiry from ${name}: ${topicLabel}`,
      from_name: 'jvsolutions-llc.com',
      name,
      email,
      organization: company || '—',
      topic: topicLabel,
      message,
      botcheck: data.get('botcheck') ? true : '',
    }),
  })
  const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string }
  if (!res.ok || !json.success) throw new Error(json.message || 'The message could not be sent.')
  return 'sent' as const
}

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const [topic, setTopic] = useState<string | null>(null)
  const [sending, setSending] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const data = new FormData(form)
    const topicLabel = TOPICS.find((t) => t.value === topic)?.label ?? 'Not specified'
    setSending(true)
    try {
      const result = await deliver(data, topicLabel)
      if (result === 'sent') {
        toast.success('Message sent', { description: "Thanks for reaching out. We'll reply personally, soon." })
        form.reset()
        setTopic(null)
      } else {
        toast.info('Opening your email app', { description: `Or write to us directly at ${SITE.email}.` })
      }
    } catch {
      toast.error("Your message didn't go through", {
        description: `Please try again, or email ${SITE.email}.`,
        duration: 10000,
      })
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(45% 50% at 15% 30%, rgba(43,25,114,0.55), transparent 70%), radial-gradient(40% 45% at 90% 70%, rgba(242,107,0,0.22), transparent 70%), radial-gradient(35% 35% at 60% 15%, rgba(0,162,233,0.18), transparent 70%)',
        }}
      />
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Start a conversation"
            title={
              <>
                Let's talk about <span className="text-gradient">your vision</span>.
              </>
            }
            lead="Tell us a little about what you're working on. We'll reply personally to set up a free, no-pressure 30-minute consultation."
          />
          <ul data-reveal className="mt-10 grid gap-5 text-white/85">
            <li className="flex items-center gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/[0.06] text-gold ring-1 ring-white/10">
                <Icon icon={Mail01Icon} />
              </span>
              <a href={`mailto:${SITE.email}`} className="inline-block py-2 text-white hover:text-gold">
                {SITE.email}
              </a>
            </li>
            <li className="flex items-center gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/[0.06] text-gold ring-1 ring-white/10">
                <Icon icon={GlobalIcon} />
              </span>
              Remote-first, serving clients across the United States
            </li>
            <li className="flex items-center gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-white/[0.06] text-gold ring-1 ring-white/10">
                <Icon icon={Clock01Icon} />
              </span>
              Every inquiry is read and answered personally
            </li>
          </ul>
        </div>

        <div
          data-reveal
          className="relative isolate overflow-hidden rounded-[36px] border border-white/10 p-6 sm:p-9"
          style={{
            background:
              'radial-gradient(80% 60% at 0% 0%, rgba(0,162,233,0.30), transparent 70%), radial-gradient(70% 60% at 100% 100%, rgba(237,190,0,0.22), transparent 70%), linear-gradient(160deg,#141040 0%,#0c0f26 100%)',
          }}
        >
          <form ref={formRef} onSubmit={onSubmit} className="grid grid-cols-[minmax(0,1fr)] gap-8">
            {/* Honeypot for bots: hidden from people and assistive tech. */}
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <div className="grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-10 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-y-8">
              <Field name="name">
                <FieldLabel className={labelClass}>Full name</FieldLabel>
                <GlassInput size="lg" className="w-full" required autoComplete="name" placeholder="Jane Doe" clearLabel="Clear name" />
                <GlassInputError match="valueMissing">Please enter your name.</GlassInputError>
              </Field>
              <Field name="email">
                <FieldLabel className={labelClass}>Work email</FieldLabel>
                <GlassInput
                  size="lg"
                  className="w-full"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="jane@company.com"
                  clearLabel="Clear email"
                />
                <GlassInputError match="valueMissing">Please enter your email.</GlassInputError>
                <GlassInputError match="typeMismatch">Please enter a valid email address.</GlassInputError>
              </Field>
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-10 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-y-8">
              <Field name="company">
                <FieldLabel className={labelClass}>Organization (optional)</FieldLabel>
                <GlassInput size="lg" className="w-full" autoComplete="organization" placeholder="Company name" clearLabel="Clear organization" />
              </Field>
              <div className="[&_label]:mb-2 [&_label]:block [&_label]:text-sm [&_label]:font-medium [&_label]:text-white/80">
                <GlassSelect
                  label="How can we help?"
                  placeholder="Choose a topic"
                  name="topic"
                  className="w-full"
                  value={topic}
                  onValueChange={setTopic}
                  options={TOPICS}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className={labelClass}>
                What are you working on?
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                minLength={10}
                className="textarea"
                placeholder="A few sentences about your goals, challenges or timeline."
              />
            </div>

            <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-xs text-xs leading-relaxed text-white/65">
                We only use your details to reply to you. No newsletters, no sharing.
              </p>
              <GlassButton type="submit" material="tinted" size="lg" disabled={sending} className="w-full bg-gold font-semibold text-ink sm:w-auto">
                {sending ? 'Sending…' : 'Send message'}
              </GlassButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
