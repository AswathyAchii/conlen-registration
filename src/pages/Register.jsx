import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import WhatsAppIcon from '../components/WhatsAppIcon'

const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER
const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL

const PROGRAM_MAP = {
  foundation: 'Metabolic Reset — Foundation',
  transformation: 'Metabolic Reset — Transformation',
  premium: 'Metabolic Reset — Premium 1:1',
}

const INITIAL_FORM = {
  name: '', phone: '', email: '', age: '',
  gender: '', city: '', program: '', goal: '',
  start: '', source: '', notes: '', consent: false,
}

export default function Register() {
  const [searchParams] = useSearchParams()
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [consentError, setConsentError] = useState(false)

  useEffect(() => {
    const p = searchParams.get('program')
    if (p && PROGRAM_MAP[p]) setForm(f => ({ ...f, program: PROGRAM_MAP[p] }))
  }, [])

  const set = (key, value) => {
    setForm(f => ({ ...f, [key]: value }))
    if (errors[key]) setErrors(e => ({ ...e, [key]: false }))
  }

  const saveToSheet = (data) => {
    if (!APPS_SCRIPT_URL) return
    fetch(APPS_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain' },
      body: JSON.stringify(data),
    }).catch(() => {})
  }

  const submit = () => {
    const required = ['name', 'phone', 'age', 'city', 'program']
    const newErrors = {}
    let ok = true
    required.forEach(k => {
      if (!String(form[k]).trim()) { newErrors[k] = true; ok = false }
    })
    setErrors(newErrors)
    if (!form.consent) { setConsentError(true); ok = false }
    else setConsentError(false)
    if (!ok) return

    const lines = ['*New Registration — Conlen Metabolic Reset*', '']
    lines.push('👤 Name: ' + form.name)
    lines.push('📱 WhatsApp: ' + form.phone)
    if (form.email)  lines.push('✉️ Email: ' + form.email)
    lines.push('🎂 Age: ' + form.age)
    if (form.gender) lines.push('⚧ Gender: ' + form.gender)
    lines.push('📍 Location: ' + form.city)
    lines.push('📋 Program: ' + form.program)
    if (form.goal)   lines.push('🎯 Goal: ' + form.goal)
    if (form.start)  lines.push('📅 Preferred start: ' + form.start)
    if (form.source) lines.push('🔎 Heard via: ' + form.source)
    if (form.notes)  lines.push('📝 Notes: ' + form.notes)

    saveToSheet({
      name: form.name, phone: form.phone, email: form.email,
      age: form.age, gender: form.gender, city: form.city,
      program: form.program, goal: form.goal, start: form.start,
      source: form.source, notes: form.notes,
    })

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`
    window.open(url, '_blank')
  }

  const field = (id, extra = {}) => ({
    id,
    value: form[id],
    className: errors[id] ? 'err' : undefined,
    onChange: e => set(id, e.target.value),
    ...extra,
  })

  return (
    <>
      <header className="form-head">
        <div className="mono">Conlen Metabolic Reset</div>
        <h1>Program Registration</h1>
        <p>Connect to a healthier you</p>
      </header>

      <div className="form-wrap">
        <div className="form-card">
          <p className="form-lead">
            Welcome — let's get you started. Fill this in and your details land straight in our hands on WhatsApp. We'll confirm your spot and share the next steps.
          </p>

          <div className="field">
            <label htmlFor="name">Full name <span className="req">*</span></label>
            <input type="text" placeholder="Your full name" autoComplete="name" {...field('name')} />
          </div>

          <div className="row">
            <div className="field">
              <label htmlFor="phone">WhatsApp number <span className="req">*</span></label>
              <input type="tel" inputMode="tel" placeholder="+91 98XXXXXXXX" autoComplete="tel" {...field('phone')} />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input type="email" placeholder="you@email.com" autoComplete="email" {...field('email')} />
            </div>
          </div>

          <div className="row">
            <div className="field">
              <label htmlFor="age">Age <span className="req">*</span></label>
              <input type="number" min="12" max="100" placeholder="e.g. 32" {...field('age')} />
            </div>
            <div className="field">
              <label htmlFor="gender">Gender</label>
              <select {...field('gender')}>
                <option value="">Select</option>
                <option>Female</option>
                <option>Male</option>
                <option>Prefer not to say</option>
              </select>
            </div>
          </div>

          <div className="field">
            <label htmlFor="city">City / Location <span className="req">*</span></label>
            <input type="text" placeholder="e.g. Calicut, Kerala" {...field('city')} />
          </div>

          <div className="field">
            <label htmlFor="program">Which program are you joining? <span className="req">*</span></label>
            <select {...field('program')}>
              <option value="">Select a program</option>
              <option>Metabolic Reset — Foundation</option>
              <option>Metabolic Reset — Transformation</option>
              <option>Metabolic Reset — Premium 1:1</option>
              <option>Not sure yet — guide me</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="goal">Your main goal</label>
            <select {...field('goal')}>
              <option value="">Select</option>
              <option>Weight management</option>
              <option>More energy through the day</option>
              <option>Better digestion / gut health</option>
              <option>Blood sugar / metabolic health</option>
              <option>Build a sustainable routine</option>
              <option>Overall wellbeing</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="start">Preferred start date</label>
            <input type="date" {...field('start')} />
          </div>

          <div className="field">
            <label htmlFor="source">How did you hear about us?</label>
            <select {...field('source')}>
              <option value="">Select</option>
              <option>Instagram</option>
              <option>WhatsApp</option>
              <option>A friend / referral</option>
              <option>Webinar / event</option>
              <option>Google</option>
              <option>Other</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="notes">
              Anything you'd like us to know?{' '}
              <span style={{ fontWeight: 400, color: 'var(--muted)' }}>(optional)</span>
            </label>
            <textarea placeholder="A note about your goals, schedule, or questions..." {...field('notes')} />
          </div>

          <div
            className="consent"
            style={consentError ? { borderColor: '#C0392B' } : undefined}
          >
            <input
              type="checkbox"
              id="consent"
              checked={form.consent}
              onChange={e => {
                set('consent', e.target.checked)
                if (e.target.checked) setConsentError(false)
              }}
            />
            <label htmlFor="consent">
              I'd like to join the Conlen Metabolic Reset program and consent to being contacted on WhatsApp about my registration.
            </label>
          </div>

          <button className="submit-btn" onClick={submit}>
            <WhatsAppIcon />
            Submit &amp; send on WhatsApp
          </button>

          <p className="form-foot">Conlen Metabolic Reset · Calicut, Kerala</p>
        </div>
      </div>
    </>
  )
}
