// src/components/sections/Contact/Contact.jsx

import { useState, useRef } from 'react'
import { useLanguage } from '../../../context/LanguageContext'
import { FiMail, FiSend, FiCheck, FiAlertCircle } from 'react-icons/fi'
import { FaWhatsapp, FaTelegram } from 'react-icons/fa'
import emailjs from '@emailjs/browser'
import './Contact.css'

const Contact = () => {
  const { t } = useLanguage()
  const formRef = useRef()
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  
  const [status, setStatus] = useState({
    loading: false,
    success: false,
    error: false
  })

  const socials = [
    { 
      icon: <FaWhatsapp />, 
      href: 'https://wa.me/201234567890',  // 🔴 غير الرقم
      label: 'WhatsApp' 
    },
    { 
      icon: <FiMail />, 
      href: 'mailto:your@email.com',  // 🔴 غير الإيميل
      label: 'Email' 
    },
    { 
      icon: <FaTelegram />, 
      href: 'https://t.me/username',  // 🔴 غير اليوزر
      label: 'Telegram' 
    }
  ]

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ loading: true, success: false, error: false })

    try {
      await emailjs.sendForm(
        'YOUR_SERVICE_ID',    // 🔴 غيرها بالـ Service ID بتاعك
        'YOUR_TEMPLATE_ID',   // 🔴 غيرها بالـ Template ID بتاعك
        formRef.current,
        'YOUR_PUBLIC_KEY'     // 🔴 غيرها بالـ Public Key بتاعك
      )

      setStatus({ loading: false, success: true, error: false })
      setFormData({ name: '', email: '', message: '' })

      setTimeout(() => {
        setStatus({ loading: false, success: false, error: false })
      }, 5000)

    } catch (error) {
      console.error('EmailJS Error:', error)
      setStatus({ loading: false, success: false, error: true })

      setTimeout(() => {
        setStatus({ loading: false, success: false, error: false })
      }, 5000)
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-info">
            <div className="section-header">
              <span className="section-label">{t.contact.label}</span>
              <h2 className="section-title">
                {t.contact.title} <span className="highlight">{t.contact.titleHighlight}</span>
              </h2>
            </div>
            <p className="contact-subtitle">{t.contact.subtitle}</p>

            <div className="contact-socials">
              {socials.map((social, index) => (
                <a 
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                >
                  {social.icon}
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>{t.contact.name}</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required 
                  disabled={status.loading}
                />
              </div>
              <div className="form-group">
                <label>{t.contact.email}</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required 
                  disabled={status.loading}
                />
              </div>
            </div>
            <div className="form-group">
              <label>{t.contact.message}</label>
              <textarea 
                rows="5" 
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                disabled={status.loading}
              ></textarea>
            </div>

            <button 
              type="submit" 
              className={`btn btn-primary ${status.loading ? 'loading' : ''} ${status.success ? 'success' : ''} ${status.error ? 'error' : ''}`}
              disabled={status.loading}
            >
              {status.loading ? (
                <>
                  <span className="spinner"></span>
                  {t.contact.sending || 'Sending...'}
                </>
              ) : status.success ? (
                <>
                  <FiCheck />
                  {t.contact.sent || 'Message Sent!'}
                </>
              ) : status.error ? (
                <>
                  <FiAlertCircle />
                  {t.contact.error || 'Error! Try Again'}
                </>
              ) : (
                <>
                  {t.contact.send}
                  <FiSend />
                </>
              )}
            </button>

            {status.success && (
              <p className="form-message success">
                {t.contact.successMessage || 'Thank you! Your message has been sent successfully.'}
              </p>
            )}

            {status.error && (
              <p className="form-message error">
                {t.contact.errorMessage || 'Oops! Something went wrong. Please try again.'}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact