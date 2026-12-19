import { useEffect, useState } from 'react'
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { projectsData } from '../assets/assets'
import { siteConfig } from '../config/siteConfig'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const Contact = ({ preselectedProperty }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    property: '',
    preferredDate: '',
    message: '',
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submittedInfo, setSubmittedInfo] = useState(null)

  useEffect(() => {
    if (preselectedProperty) {
      setFormData((prev) => ({
        ...prev,
        property: preselectedProperty.title,
        message: prev.message || `I would like to schedule a private tour for ${preselectedProperty.title} (${preselectedProperty.location}).`,
      }))
    }
  }, [preselectedProperty])

  const validate = () => {
    const nextErrors = {}
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.'
    }
    if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please include a brief message (at least 10 characters).'
    }
    return nextErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setErrors({})
    setIsSubmitting(true)

    try {
      if (siteConfig.web3FormsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: siteConfig.web3FormsKey,
            subject: `New Property Inquiry: ${formData.property || 'General'}`,
            ...formData,
          }),
        })
        if (!res.ok) throw new Error('Submission failed')
      }

      const record = {
        id: Date.now(),
        ...formData,
        submittedAt: new Date().toISOString(),
        mode: siteConfig.web3FormsKey ? 'live' : 'demo',
      }
      const existing = JSON.parse(localStorage.getItem('estate_inquiries') || '[]')
      localStorage.setItem('estate_inquiries', JSON.stringify([record, ...existing].slice(0, 5)))

      setSubmittedInfo(record)
      setFormData({
        name: '',
        email: '',
        phone: '',
        property: '',
        preferredDate: '',
        message: '',
      })
    } catch {
      setErrors({
        submit: 'Unable to send inquiry right now. Please try again or email our concierge directly.',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="Contact"
      className="py-10 sm:py-12 md:py-14 px-4 sm:px-6 md:px-12 lg:px-24 bg-white border-t border-slate-200/70"
    >
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Private Advisory
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Schedule a tour or request floor plans
            </h2>
          </div>
          <p className="text-slate-600 text-xs sm:text-sm max-w-md">
            Send us a note and a dedicated advisor will respond promptly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <div className="lg:col-span-4 space-y-5 bg-slate-50 border border-slate-200/80 rounded-2xl p-5 sm:p-6">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Concierge Desk</h3>
              <p className="text-sm text-slate-600 mt-1">
                Available Monday–Saturday, 9:00 AM to 6:30 PM local time.
              </p>
            </div>

            <div className="space-y-4 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">Email</p>
                  <p className="text-slate-600 break-all">{siteConfig.contactEmail}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">Phone</p>
                  <p className="text-slate-600">{siteConfig.contactPhone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-slate-900">Flagship Office</p>
                  <p className="text-slate-600">450 Montgomery St, Suite 1200, San Francisco, CA</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            {submittedInfo && (
              <div
                role="status"
                className="mb-6 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-emerald-900"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-bold">Tour Request Recorded</p>
                  <p className="mt-1 text-emerald-800">
                    Thank you, {submittedInfo.name}. Your inquiry
                    {submittedInfo.property ? ` for ${submittedInfo.property}` : ''} has been
                    saved{submittedInfo.mode === 'demo' ? ' in local demo mode' : ' and dispatched'}.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Alex Morgan"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-600"
                  />
                  {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Your Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-600"
                  />
                  {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Phone (Optional)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 234-5678"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-600"
                  />
                </div>

                <div>
                  <label htmlFor="contact-property" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Property of Interest
                  </label>
                  <select
                    id="contact-property"
                    value={formData.property}
                    onChange={(e) => setFormData({ ...formData, property: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-600"
                  >
                    <option value="">General Inquiry</option>
                    {projectsData.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title} ({p.city})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-date" className="block text-sm font-medium text-slate-700 mb-1.5">
                    Preferred Tour Date
                  </label>
                  <input
                    id="contact-date"
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your timeline, preferred neighborhoods, or tour availability..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-600 resize-none"
                />
                {errors.message && <p className="text-xs text-rose-600 mt-1">{errors.message}</p>}
              </div>

              {errors.submit && <p className="text-sm text-rose-600">{errors.submit}</p>}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm px-8 py-3.5 rounded-xl transition shadow-md shadow-blue-600/20"
              >
                <Send className="w-4 h-4" />
                {isSubmitting ? 'Sending Inquiry...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
