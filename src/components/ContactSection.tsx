'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Mail,
  Send,
  Copy,
  Check,
  Github,
  Linkedin,
  Instagram,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'
import styles from './ContactSection.module.scss'

const INQUIRY_TYPES = ['AI / ML Role', 'Project Inquiry', 'Collaboration', 'Say Hi']

export default function ContactSection() {
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [senderEmail, setSenderEmail] = useState('')
  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0])
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const email = 'amirhamza365214@gmail.com'

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !senderEmail.trim() || !message.trim()) return

    setStatus('sending')
    const submittedAt = new Date().toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `[Portfolio · ${inquiryType}] New message from ${name.trim()}`,
          _template: 'box',
          _replyto: senderEmail.trim(),
          Inquiry_Category: inquiryType,
          Sender_Name: name.trim(),
          Sender_Email: senderEmail.trim(),
          Submitted_At: submittedAt,
          Message: message.trim(),
        }),
      })

      if (res.ok) {
        setStatus('sent')
        setName('')
        setSenderEmail('')
        setMessage('')
      } else {
        throw new Error('Failed to send')
      }
    } catch {
      setStatus('error')
      const subject = encodeURIComponent(`[${inquiryType}] Portfolio Inquiry from ${name.trim()}`)
      const body = encodeURIComponent(
        `Category: ${inquiryType}\nName: ${name.trim()}\nEmail: ${senderEmail.trim()}\nSent: ${submittedAt}\n\nMessage:\n${message.trim()}`
      )
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
    }
  }

  return (
    <section id="contact" className={styles.section} aria-labelledby="contact-heading">
      <motion.div
        className={styles.container}
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.2, 0, 0, 1] }}
      >
        <div className={styles.header}>
          <span className={styles.badge}>
            <Sparkles size={13} />
            <span>06 / Connect</span>
          </span>
          <h2 id="contact-heading" className={styles.sectionTitle}>
            Open to Opportunities &amp; Collaborations
          </h2>
          <p className={styles.sectionSubtitle}>
            Send a structured message straight to my inbox, or connect on LinkedIn, GitHub &amp; Instagram.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Left: Direct Contact Form */}
          <form className={`${styles.formCard} liquid-glass liquid-glass-2`} onSubmit={handleSubmit}>
            <div className={styles.statusBox}>
              <span className={styles.statusPulse} />
              <span className={styles.statusText}>Direct Inbox Delivery Enabled</span>
            </div>

            <div className={styles.fieldGroup}>
              <span className={styles.label}>Inquiry Topic</span>
              <div className={styles.topicGrid}>
                {INQUIRY_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setInquiryType(type)}
                    className={`${styles.topicBtn} ${inquiryType === type ? styles.topicActive : ''}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="contact-name" className={styles.label}>
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="e.g. Alex Rivera"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={styles.input}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="contact-email" className={styles.label}>
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="alex@company.com"
                value={senderEmail}
                onChange={(e) => setSenderEmail(e.target.value)}
                className={styles.input}
              />
            </div>

            <div className={styles.fieldGroup}>
              <label htmlFor="contact-message" className={styles.label}>
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                placeholder="Tell me about the role, project, or collaboration..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className={styles.textarea}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className={styles.submitBtn}
              data-magnetic
            >
              <Send size={17} />
              <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
            </button>

            {status === 'sent' && (
              <div className={styles.feedbackSuccess} role="status">
                <CheckCircle2 size={18} />
                <span>Message delivered! Hamza will receive it in his inbox.</span>
              </div>
            )}

            {status === 'error' && (
              <div className={styles.feedbackInfo} role="status">
                <AlertCircle size={18} />
                <span>Opening your email client to send directly to {email}.</span>
              </div>
            )}
          </form>

          {/* Right: Direct Email Copy + LinkedIn + GitHub + Instagram */}
          <div className={`${styles.card} liquid-glass liquid-glass-2`}>
            <div className={styles.emailContainer}>
              <div className={styles.emailDisplay}>
                <Mail className={styles.emailIcon} size={20} />
                <span>{email}</span>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className={styles.copyBtn}
                aria-label="Copy email address"
              >
                {copied ? <Check size={17} /> : <Copy size={17} />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>

            <div className={styles.socialGrid}>
              <a
                href="https://www.linkedin.com/in/amir-hamza-622a62275"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialCard}
              >
                <Linkedin size={22} />
                <div>
                  <h4>LinkedIn</h4>
                  <p>Saiyad Amir Hamza</p>
                </div>
              </a>

              <a
                href="https://github.com/Hamza-Learner"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialCard}
              >
                <Github size={22} />
                <div>
                  <h4>GitHub</h4>
                  <p>github.com/Hamza-Learner</p>
                </div>
              </a>

              <a
                href="https://instagram.com/_amir.hamza__"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialCard}
              >
                <Instagram size={22} />
                <div>
                  <h4>Instagram</h4>
                  <p>@_amir.hamza__</p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Clean Editorial Footer */}
        <footer className={styles.footer}>
          <span>© 2026 Saiyad Amir Hamza</span>
          <span>Bangalore, India · AI &amp; RAG Systems</span>
        </footer>
      </motion.div>
    </section>
  )
}
