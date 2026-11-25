import { useState } from 'react'
import Section from './Section'

const EMAIL = 'mnazrulaizad@gmail.com'

// Paste a Formspree form ID here (free at https://formspree.io) to receive messages by email.
// While it is empty, the form opens the visitor's email app with the message ready to send.
const FORMSPREE_ID = ''

export default function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | opened | error

  function validate() {
    const errs = {}
    if (!form.name.trim())                              errs.name    = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email   = 'Please enter a valid email.'
    if (form.message.trim().length < 10)                errs.message = 'Message must be at least 10 characters.'
    return errs
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }

    if (!FORMSPREE_ID) {
      const subject = encodeURIComponent(`Portfolio message from ${form.name.trim()}`)
      const body = encodeURIComponent(`${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`)
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`
      setStatus('opened')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Send failed')
      setForm({ name: '', email: '', message: '' })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const inputClass = (field) =>
    `w-full rounded-input border bg-mist px-4 py-3 text-body-sm text-ink placeholder:text-slate outline-none
     focus:border-ink focus:bg-paper
     ${errors[field] ? 'border-red-700' : 'border-hairline'}`

  const labelClass = 'block text-caption text-slate mb-1.5'
  const errorClass = 'mt-1 text-body-sm text-red-700'
  const textLink =
    'underline underline-offset-4 decoration-hairline hover:decoration-ink transition-colors'

  return (
    <Section
      id="contact"
      title="Contact"
      description="Have a project in mind or just want to say hello? Email me, or use the form."
    >
      <div className="grid gap-12 md:grid-cols-5">

        <div className="md:col-span-2">
          <a
            href={`mailto:${EMAIL}`}
            className="inline-block break-words font-heading text-heading-sm font-medium text-ink underline underline-offset-8
                       decoration-hairline hover:decoration-ink transition-colors"
          >
            {EMAIL}
          </a>
          <p className="mt-6 text-body-sm font-medium text-ink">
            <a href="https://github.com/nazrul-ancala" target="_blank" rel="noopener noreferrer" className={textLink}>
              GitHub
            </a>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="md:col-span-3 max-w-xl" noValidate>
          {status === 'sent' ? (
            <div role="status">
              <h3 className="font-heading text-heading-sm font-medium">Message received</h3>
              <p className="mt-2 text-body-lg text-slate">I&apos;ll get back to you as soon as possible.</p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className={`mt-6 cursor-pointer text-body-sm font-medium text-ink ${textLink}`}
              >
                Send another message
              </button>
            </div>
          ) : status === 'opened' ? (
            <div role="status">
              <h3 className="font-heading text-heading-sm font-medium">Check your email app</h3>
              <p className="mt-2 text-body-lg text-slate">
                Your message is ready to send there. If nothing opened, write to {EMAIL} directly.
              </p>
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className={`mt-6 cursor-pointer text-body-sm font-medium text-ink ${textLink}`}
              >
                Back to the form
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              <div>
                <label htmlFor="name" className={labelClass}>Name</label>
                <input
                  id="name" name="name" type="text"
                  value={form.name} onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  className={inputClass('name')}
                />
                {errors.name && <p className={errorClass}>{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className={labelClass}>Email</label>
                <input
                  id="email" name="email" type="email"
                  value={form.email} onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className={inputClass('email')}
                />
                {errors.email && <p className={errorClass}>{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="message" className={labelClass}>Message</label>
                <textarea
                  id="message" name="message" rows={5}
                  value={form.message} onChange={handleChange}
                  placeholder="Tell me about your project"
                  aria-invalid={Boolean(errors.message)}
                  className={inputClass('message')}
                />
                {errors.message && <p className={errorClass}>{errors.message}</p>}
              </div>

              {status === 'error' && (
                <p role="alert" className={errorClass}>
                  Could not send your message. Please email {EMAIL} directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="self-start cursor-pointer rounded-button bg-charcoal px-5 py-[9px] text-body-sm font-medium text-white
                           shadow-button hover:bg-ink transition-colors disabled:cursor-wait disabled:opacity-60"
              >
                {status === 'sending' ? 'Sending...' : 'Send message'}
              </button>
            </div>
          )}
        </form>

      </div>
    </Section>
  )
}
