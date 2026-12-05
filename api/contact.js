// Vercel Function: POST /api/contact
// Sends a contact form message by email through Resend (https://resend.com).
//
// Environment variables (set them in the Vercel project, never in code):
//   RESEND_API_KEY      required
//   CONTACT_TO_EMAIL    inbox that receives messages (default below)
//   CONTACT_FROM_EMAIL  sender shown in that inbox (default: Resend's test sender)

const DEFAULT_TO = 'ajdinhukic007@gmail.com'
const DEFAULT_FROM = 'Portfolio contact <onboarding@resend.dev>'
const MAX_LENGTH = { name: 100, email: 254, message: 5000 }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request) {
  let body
  try {
    body = await request.json()
  } catch {
    return json({ error: 'Invalid request.' }, 400)
  }

  const name = String(body?.name ?? '').replace(/\s+/g, ' ').trim()
  const email = String(body?.email ?? '').trim()
  const message = String(body?.message ?? '').trim()

  // Spam trap: the "website" field is hidden from people, so only bots fill it.
  // Answer as if it worked so they don't retry.
  if (body?.website) return json({ ok: true })

  if (!EMAIL_PATTERN.test(email) || email.length > MAX_LENGTH.email) {
    return json({ error: 'Please enter a valid email address.' }, 400)
  }
  if (!message) {
    return json({ error: 'Please write a message.' }, 400)
  }
  if (name.length > MAX_LENGTH.name || message.length > MAX_LENGTH.message) {
    return json({ error: 'Your message is too long.' }, 400)
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('Contact form: RESEND_API_KEY is not set')
    return json({ error: 'Email is not set up yet.' }, 500)
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || DEFAULT_FROM,
      to: [process.env.CONTACT_TO_EMAIL || DEFAULT_TO],
      reply_to: email,
      subject: `Portfolio message from ${name || email}`,
      text: `From: ${name || '(no name given)'} <${email}>\n\n${message}`,
    }),
  })

  if (!response.ok) {
    console.error('Contact form: Resend returned', response.status, await response.text())
    return json({ error: 'The message could not be sent right now.' }, 502)
  }

  return json({ ok: true })
}

function json(data, status = 200) {
  return Response.json(data, { status })
}
