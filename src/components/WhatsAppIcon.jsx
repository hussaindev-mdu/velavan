import { WHATSAPP_PATH } from '../lib/whatsappPath.js'

export default function WhatsAppIcon({ className = 'size-5', ...rest }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false" className={className} {...rest}>
      <path d={WHATSAPP_PATH} />
    </svg>
  )
}
