<template>
  <section id="contact" class="section">
    <div class="container">
      <SectionHeader
        index="06"
        eyebrow="Contact"
        lede="Have a role, a project or a question? Send a message and I'll get back to you."
      >
        Let's build <span class="gradient-text">something</span>
      </SectionHeader>

      <div class="contact-grid">
        <form ref="form" class="contact-form card" @submit.prevent="sendEmail" v-reveal>
          <div class="field">
            <label for="contact-name">Full name</label>
            <input id="contact-name" type="text" name="name" autocomplete="name" maxlength="100" placeholder="Jane Doe" />
          </div>
          <div class="field">
            <label for="contact-email">Email <span aria-hidden="true">*</span></label>
            <input id="contact-email" type="email" name="email" autocomplete="email" maxlength="254" placeholder="jane@studio.com" required />
          </div>
          <div class="field">
            <label for="contact-message">Message <span aria-hidden="true">*</span></label>
            <textarea
              id="contact-message"
              name="message"
              rows="6"
              maxlength="5000"
              placeholder="Hi Ajdin, I'm reaching out about…"
              required
            ></textarea>
          </div>
          <!-- Spam trap: hidden from people, bots fill it in -->
          <div class="trap" aria-hidden="true">
            <label for="contact-website">Website</label>
            <input id="contact-website" type="text" name="website" tabindex="-1" autocomplete="off" />
          </div>
          <button class="btn btn-primary send" type="submit" :disabled="isSending">
            {{ isSending ? 'Sending…' : 'Send message' }}
            <i class="fa-solid fa-paper-plane" aria-hidden="true"></i>
          </button>
        </form>

        <aside class="contact-card card" v-reveal="120">
          <h3>{{ profile.firstName }} {{ profile.lastName }}</h3>
          <p class="contact-role">{{ profile.role }}</p>

          <ul class="channels">
            <li>
              <a :href="`mailto:${profile.email}`">
                <i class="fa-solid fa-envelope" aria-hidden="true"></i>
                <span>{{ profile.email }}</span>
              </a>
            </li>
            <li>
              <a :href="`tel:${profile.phone.replace(/\s/g, '')}`">
                <i class="fa-solid fa-phone" aria-hidden="true"></i>
                <span>{{ profile.phone }}</span>
              </a>
            </li>
            <li>
              <span class="channel">
                <i class="fa-solid fa-location-dot" aria-hidden="true"></i>
                <span>{{ profile.location }}</span>
              </span>
            </li>
          </ul>

          <ul class="socials">
            <li v-for="social in profile.socials" :key="social.label">
              <a :href="social.url" target="_blank" rel="noopener" :aria-label="social.label" :title="social.label">
                <i :class="social.icon" aria-hidden="true"></i>
              </a>
            </li>
          </ul>

          <img class="signature" :src="signature" alt="Ajdin Hukić signature" width="820" height="200" loading="lazy" />
        </aside>
      </div>
    </div>
  </section>
</template>

<script setup>
import { getCurrentInstance, ref } from 'vue'
import SectionHeader from './SectionHeader.vue'
import signature from '../assets/signature.webp'
import { profile } from '../data/profile'

const form = ref(null)
const isSending = ref(false)
const toast = getCurrentInstance().appContext.config.globalProperties.$toast

// Posts the form to the Vercel Function in api/contact.js, which sends the email.
async function sendEmail() {
  if (isSending.value) return
  isSending.value = true
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form.value))),
    })
    const result = await response.json().catch(() => ({}))
    if (!response.ok) {
      toast.error(`${result.error || 'Something went wrong.'} You can also email me at ${profile.email}.`)
      return
    }
    toast.success('Message sent. Thanks, I’ll get back to you soon!')
    form.value.reset()
  } catch {
    toast.error(`Couldn't reach the server. Please email me at ${profile.email}.`)
  } finally {
    isSending.value = false
  }
}
</script>

<style scoped>
.contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  gap: 24px;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 32px;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

label {
  color: var(--text-muted);
  font-size: 13px;
  font-weight: 500;
}

label span {
  color: var(--accent);
}

input,
textarea {
  width: 100%;
  padding: 14px 16px;
  border: 1px solid var(--border);
  border-radius: 14px;
  outline: none;
  background: rgba(7, 8, 13, 0.6);
  font-size: 15px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

textarea {
  min-height: 150px;
  resize: vertical;
}

input::placeholder,
textarea::placeholder {
  color: var(--text-faint);
}

input:focus,
textarea:focus {
  border-color: rgba(255, 107, 53, 0.6);
  box-shadow: 0 0 0 4px rgba(255, 107, 53, 0.12);
}

.send {
  align-self: flex-start;
  margin-top: 4px;
}

.trap {
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
}

.contact-card {
  display: flex;
  flex-direction: column;
  padding: 32px;
  background:
    radial-gradient(500px 260px at 100% 0%, rgba(255, 107, 53, 0.1), transparent 70%),
    var(--surface);
}

.contact-card h3 {
  font-size: 28px;
}

.contact-role {
  margin-top: 4px;
  color: var(--accent);
  font-family: var(--font-mono);
  font-size: 13px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.channels {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 28px;
}

.channels a,
.channel {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 10px 0;
  color: var(--text-muted);
  overflow-wrap: anywhere;
  transition: color 0.2s ease;
}

.channels a:hover {
  color: var(--text);
}

.channels i {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border: 1px solid var(--border);
  border-radius: 12px;
  color: var(--accent);
  font-size: 14px;
}

.socials {
  display: flex;
  gap: 10px;
  margin-top: 24px;
}

.socials a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border: 1px solid var(--border);
  border-radius: 50%;
  color: var(--text-muted);
  transition: color 0.2s ease, border-color 0.2s ease;
}

.socials a:hover {
  color: var(--accent);
  border-color: rgba(255, 107, 53, 0.5);
}

.signature {
  width: 220px;
  height: auto;
  margin-top: auto;
  padding-top: 28px;
  opacity: 0.85;
}

@media (max-width: 860px) {
  .contact-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .contact-form,
  .contact-card {
    padding: 22px;
  }

  .send {
    align-self: stretch;
  }
}
</style>
