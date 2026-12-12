import { useState } from 'react'
import { CircleAlert, MapPin, Phone, Send } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import Reveal from '../components/Reveal.jsx'
import Seo from '../components/Seo.jsx'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'
import { ADDRESS_LINES, MAP_EMBED, MAP_LINK, PHONE_DISPLAY, PHONE_TEL, waLink } from '../lib/site.js'

// Layout adapted from 21st.dev contact sections: info column beside the form card.
const SYSTEM_TYPES = ['Residential', 'Commercial', 'Industrial']
const CAPACITY_OPTIONS = ['1 KW', '2 KW', '3 KW', '5 KW', '10 KW+', 'Not sure — please advise']
const empty = { name: '', phone: '', location: '', system: '', capacity: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  const digits = v.phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '')
  if (!/^[6-9]\d{9}$/.test(digits)) e.phone = 'Enter a 10-digit mobile number, e.g. 97916 77943.'
  if (v.location.trim().length < 2) e.location = 'Please enter your town or village.'
  if (!v.system) e.system = 'Choose a system type.'
  if (!v.capacity) e.capacity = 'Choose a capacity, or "Not sure".'
  return { errors: e, phone: digits }
}

function buildMessage(v, phone) {
  return [
    'Hi Velavan Solar, I would like a free site inspection.',
    '',
    `Name: ${v.name.trim()}`,
    `Phone: +91 ${phone}`,
    `Location: ${v.location.trim()}`,
    `System type: ${v.system}`,
    `Capacity: ${v.capacity}`,
  ].join('\n')
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
      </label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-1.5 text-sm font-medium text-error">
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

const inputCls = (err) =>
  `block w-full min-h-12 rounded-lg border bg-white px-4 text-base text-navy placeholder:text-ink-soft/70 transition-[border-color,box-shadow] focus:outline-none focus-visible:outline-none focus:ring-4 focus:ring-gold/40 ${
    err ? 'border-error' : 'border-hairline hover:border-ink-soft/40 focus:border-navy'
  }`
const selectBg =
  "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%230B2A6F%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:20px] bg-[right_14px_center] bg-no-repeat pr-11"

function InfoRow({ href, external, icon, label, children }) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="card card-hover flex min-h-16 items-center gap-4 px-5 py-4"
    >
      {icon}
      <span>
        <span className="block text-sm text-ink-soft">{label}</span>
        <span className="block font-semibold leading-snug">{children}</span>
      </span>
    </a>
  )
}

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }
  const onSubmit = (e) => {
    e.preventDefault()
    const { errors: errs, phone } = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    window.open(waLink(buildMessage(values, phone)), '_blank', 'noopener,noreferrer')
    setSent(true)
  }
  const aria = (k) => ({
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `f-${k}-error` : undefined,
  })

  return (
    <>
      <Seo
        title="Contact & Free Site Inspection"
        description="Book a free solar site inspection in Vriddhachalam & Cuddalore. Call +91 97916 77943, WhatsApp us, or visit 1/307, Main Road, Vriddhachalam."
      />
      <PageHeader
        eyebrow="Contact"
        title="Book your free site inspection"
        line="Serving Vriddhachalam & Cuddalore District. We reply on WhatsApp or by phone."
        frame={1}
      />

      <section aria-labelledby="form-title" className="section bg-cream">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <form noValidate onSubmit={onSubmit} aria-labelledby="form-title" className="card bg-white p-6 sm:p-9">
              <p className="eyebrow">Free site inspection</p>
              <h2 id="form-title" className="h2 mt-4">
                Tell us about your site
              </h2>
              <p className="mt-3 text-ink-soft">All fields are required. Submitting opens WhatsApp with your details ready to send.</p>

              <div className="mt-8 grid gap-6 sm:grid-cols-2">
                <Field id="f-name" label="Name" error={errors.name}>
                  <input id="f-name" name="name" autoComplete="name" value={values.name} onChange={set('name')} className={inputCls(errors.name)} {...aria('name')} />
                </Field>
                <Field id="f-phone" label="Phone" error={errors.phone}>
                  <input id="f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit mobile number" value={values.phone} onChange={set('phone')} className={inputCls(errors.phone)} {...aria('phone')} />
                </Field>
                <div className="sm:col-span-2">
                  <Field id="f-location" label="Location" error={errors.location}>
                    <input id="f-location" name="location" autoComplete="address-level2" placeholder="Town or village" value={values.location} onChange={set('location')} className={inputCls(errors.location)} {...aria('location')} />
                  </Field>
                </div>
                <Field id="f-system" label="System type" error={errors.system}>
                  <select id="f-system" name="system" value={values.system} onChange={set('system')} className={`${inputCls(errors.system)} ${selectBg}`} {...aria('system')}>
                    <option value="" disabled>
                      Select type
                    </option>
                    {SYSTEM_TYPES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </Field>
                <Field id="f-capacity" label="Capacity" error={errors.capacity}>
                  <select id="f-capacity" name="capacity" value={values.capacity} onChange={set('capacity')} className={`${inputCls(errors.capacity)} ${selectBg}`} {...aria('capacity')}>
                    <option value="" disabled>
                      Select capacity
                    </option>
                    {CAPACITY_OPTIONS.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </Field>
              </div>

              <button type="submit" className="btn btn-gold mt-8 w-full sm:w-auto">
                <Send className="size-4" aria-hidden="true" />
                Send on WhatsApp
              </button>
              <p role="status" className="mt-4 min-h-6 text-sm font-medium text-leaf-ink">
                {sent ? 'WhatsApp opened in a new tab with your details. Press send there to reach us.' : ''}
              </p>
            </form>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.08}>
            <p className="eyebrow">Reach us directly</p>
            <ul className="mt-5 grid gap-3">
              <li>
                <InfoRow href={PHONE_TEL} label="Call us" icon={<span className="icon-circle size-11"><Phone className="size-5" aria-hidden="true" /></span>}>
                  <span className="text-lg">{PHONE_DISPLAY}</span>
                </InfoRow>
              </li>
              <li>
                <InfoRow
                  href={waLink()}
                  external
                  label="WhatsApp"
                  icon={
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                      <WhatsAppIcon className="size-5" />
                    </span>
                  }
                >
                  <span className="text-lg">Chat with us</span>
                </InfoRow>
              </li>
              <li>
                <InfoRow href={MAP_LINK} external label="Visit us" icon={<span className="icon-circle size-11"><MapPin className="size-5" aria-hidden="true" /></span>}>
                  <address className="not-italic">
                    {ADDRESS_LINES[0]} {ADDRESS_LINES[1]}
                  </address>
                </InfoRow>
              </li>
            </ul>
            <div className="mt-5 overflow-hidden rounded-2xl border border-hairline bg-white">
              <iframe
                title="Map showing Velavan Solar Energy & Properties, Main Road, Vriddhachalam"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-72 w-full border-0"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
