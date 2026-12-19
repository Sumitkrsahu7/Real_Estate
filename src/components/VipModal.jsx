import { useEffect, useState } from 'react'
import { CheckCircle2, Sparkles, X } from 'lucide-react'

const VipModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('')
  const [city, setCity] = useState('All Cities')
  const [error, setError] = useState('')
  const [joined, setJoined] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    const subscribers = JSON.parse(localStorage.getItem('estate_vip_subscribers') || '[]')
    localStorage.setItem(
      'estate_vip_subscribers',
      JSON.stringify([{ email: email.trim(), city, joinedAt: new Date().toISOString() }, ...subscribers])
    )
    setJoined(true)
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Join VIP Buyer List"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close VIP modal"
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>

        {joined ? (
          <div className="text-center py-6">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-slate-900">You&apos;re on the VIP List</h3>
            <p className="text-sm text-slate-600 mt-2">
              We&apos;ve saved your preference for <strong>{city}</strong>. You&apos;ll receive early access alerts for new architectural listings.
            </p>
            <button
              type="button"
              onClick={() => {
                setJoined(false)
                setEmail('')
                onClose()
              }}
              className="mt-6 w-full py-3 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition"
            >
              Back to Listings
            </button>
          </div>
        ) : (
          <>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Early Access
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Join the VIP Buyer List</h3>
            <p className="text-sm text-slate-600 mt-2">
              Get notified 48 hours before new off-market homes and luxury developments go public.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label htmlFor="vip-email" className="block text-sm font-medium text-slate-700 mb-1">
                  Email Address
                </label>
                <input
                  id="vip-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-600"
                />
                {error && <p className="text-xs text-rose-600 mt-1">{error}</p>}
              </div>

              <div>
                <label htmlFor="vip-city" className="block text-sm font-medium text-slate-700 mb-1">
                  Preferred Market
                </label>
                <select
                  id="vip-city"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-600"
                >
                  <option value="All Cities">All Cities</option>
                  <option value="Los Angeles">Los Angeles</option>
                  <option value="San Francisco">San Francisco</option>
                  <option value="Chicago">Chicago</option>
                  <option value="Austin">Austin</option>
                  <option value="Miami">Miami</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition"
              >
                Subscribe for Early Access
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

export default VipModal
