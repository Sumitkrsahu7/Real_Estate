import { useState } from 'react'
import { assets } from '../assets/assets'
import { siteConfig } from '../config/siteConfig'

const Footer = () => {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus('error')
      return
    }
    setStatus('success')
    setEmail('')
  }

  return (
    <footer className="bg-slate-950 text-slate-300 pt-10 pb-20 lg:pb-6 px-4 sm:px-6 md:px-12 lg:px-24">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          <div className="md:col-span-4">
            <img src={assets.logo} alt="Estate logo" className="h-8 w-auto mb-4" />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Curated residential real estate advisory connecting discerning buyers with architectural homes across premier US neighborhoods.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/#Header" className="hover:text-white transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/#About" className="hover:text-white transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="/properties" className="hover:text-white transition">
                  All Properties
                </a>
              </li>
              <li>
                <a href="/#Calculator" className="hover:text-white transition">
                  Mortgage Estimator
                </a>
              </li>
              <li>
                <a href="/#Contact" className="hover:text-white transition">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-3">
              Subscribe to Market Briefings
            </h3>
            <p className="text-sm text-slate-400 mb-4">
              Receive monthly architectural listings, neighborhood insights, and rate updates.
            </p>

            <form onSubmit={handleSubscribe} noValidate className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (status) setStatus('')
                }}
                placeholder="Enter your email"
                aria-label="Newsletter email address"
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition"
              >
                Subscribe
              </button>
            </form>

            {status === 'error' && (
              <p className="text-xs text-rose-400 mt-2">Please enter a valid email address.</p>
            )}
            {status === 'success' && (
              <p className="text-xs text-emerald-400 mt-2">
                Subscribed! You will receive our next market briefing.
              </p>
            )}
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.siteName}. All rights reserved. (Static Demo Portfolio)
          </p>
          <p>{siteConfig.contactEmail}</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
