import emailjs from '@emailjs/browser'

const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim()
const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim()
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim()

export const emailJsConfigured = Boolean(publicKey && serviceId && templateId)

export interface MessagePayload {
  fromName: string
  replyTo: string
  message: string
}

export async function sendPortfolioMessage({ fromName, replyTo, message }: MessagePayload): Promise<void> {
  if (!emailJsConfigured) {
    throw new Error('The contact form is not configured yet.')
  }

  const name = fromName.trim()
  const email = replyTo.trim()
  if (!name || !email || !message.trim()) {
    throw new Error('Please fill in all the fields before sending your message.')
  }

  try {
    await emailjs.send(
      serviceId!,
      templateId!,
      {
        name,
        email,
        from_name: name,
        reply_to: email,
        message,
      },
      {
        publicKey,
      }
    )
  } catch {
    throw new Error('The message could not be sent right now. Please try again or email me directly.')
  }
}
