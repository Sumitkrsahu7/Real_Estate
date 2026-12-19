import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Heart, Menu, X } from 'lucide-react'
import { assets } from '../assets/assets'

const NAV_LINKS = [
  { label: 'Home', to: '/#Header', sectionId: 'Header' },
  { label: 'About', to: '/#About', sectionId: 'About' },
  { label: 'Properties', to: '/properties', sectionId: 'Projects' },
  { label: 'Calculator', to: '/#Calculator', sectionId: 'Calculator' },
  { label: 'Testimonials', to: '/#Testimonials', sectionId: 'Testimonials' },
  { label: 'Contact', to: '/#Contact', sectionId: 'Contact' },
]

const Navbar = ({ savedCount = 0, onOpenSaved, onOpenVipModal }) => {
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('Header')
  const location = useLocation()
  const isPropertiesPage = location.pathname === '/properties'
  const useSolidHeader = isScrolled || isPropertiesPage

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (isPropertiesPage) {
      setActiveSection('Projects')
      return
    }

    if (typeof IntersectionObserver === 'undefined') return
    const sectionIds = NAV_LINKS.map((l) => l.sectionId)
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [isPropertiesPage, location.pathname])

  useEffect(() => {
    document.body.style.overflow = showMobileMenu ? 'hidden' : ''
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setShowMobileMenu(false)
    }
    if (showMobileMenu) {
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [showMobileMenu])

  const isLinkActive = (link) => {
    if (isPropertiesPage) return link.to === '/properties'
    return activeSection === link.sectionId
  }

  return (
    <header
      className={`fixed top-0 left-0 w-full z-30 transition-all duration-300 ${
        useSolidHeader
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-3'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="container mx-auto flex justify-between items-center px-4 sm:px-6 md:px-12 lg:px-24">
        <Link to="/#Header" aria-label="Estate Home" className="shrink-0">
          <img
            src={useSolidHeader ? assets.logo_dark : assets.logo}
            alt="Estate logo"
            className="h-7 sm:h-8 w-auto"
          />
        </Link>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const active = isLinkActive(link)
            return (
              <Link
                key={link.to}
                to={link.to}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1.5 text-sm font-medium transition-colors ${
                  useSolidHeader
                    ? active
                      ? 'text-blue-600 font-semibold'
                      : 'text-slate-700 hover:text-blue-600'
                    : active
                    ? 'text-white font-semibold'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full transition-all duration-200 ${
                    active ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  } ${useSolidHeader ? 'bg-blue-600' : 'bg-white'}`}
                />
              </Link>
            )
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenSaved}
            aria-label={`View saved properties (${savedCount})`}
            className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition min-h-[40px] ${
              useSolidHeader
                ? 'bg-slate-100 text-slate-800 hover:bg-slate-200'
                : 'bg-white/15 text-white hover:bg-white/25 backdrop-blur-sm border border-white/25'
            }`}
          >
            <Heart className={`w-4 h-4 ${savedCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
            <span>Saved</span>
            {savedCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[1.25rem] h-5 px-1.5 text-xs font-semibold rounded-full bg-blue-600 text-white">
                {savedCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenVipModal}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition shadow-sm min-h-[40px] ${
              useSolidHeader
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-white text-slate-900 hover:bg-slate-100'
            }`}
          >
            Join VIP List
          </button>
        </div>

        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={onOpenSaved}
            aria-label={`View saved properties (${savedCount})`}
            className={`relative p-2.5 rounded-full transition min-w-[44px] min-h-[44px] flex items-center justify-center ${
              useSolidHeader ? 'text-slate-800 bg-slate-100' : 'text-white bg-white/15'
            }`}
          >
            <Heart className={`w-5 h-5 ${savedCount > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
            {savedCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[1.15rem] h-[1.15rem] px-1 text-[10px] font-bold rounded-full bg-blue-600 text-white flex items-center justify-center">
                {savedCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setShowMobileMenu(true)}
            aria-label="Open navigation menu"
            aria-expanded={showMobileMenu}
            className={`p-2.5 rounded-lg transition min-w-[44px] min-h-[44px] flex items-center justify-center ${
              useSolidHeader ? 'text-slate-900 hover:bg-slate-100' : 'text-white hover:bg-white/15'
            }`}
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {showMobileMenu && (
        <div
          className="fixed inset-0 z-40 lg:hidden bg-slate-950/60 backdrop-blur-sm"
          onClick={() => setShowMobileMenu(false)}
        >
          <div
            className="fixed right-0 top-0 bottom-0 w-72 max-w-[85vw] bg-white shadow-2xl p-6 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-slate-100">
                <img src={assets.logo_dark} alt="Estate logo" className="h-7 w-auto" />
                <button
                  type="button"
                  onClick={() => setShowMobileMenu(false)}
                  aria-label="Close navigation menu"
                  className="p-2.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 min-w-[44px] min-h-[44px] flex items-center justify-center"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <ul className="flex flex-col gap-1.5 mt-5">
                {NAV_LINKS.map((link) => {
                  const active = isLinkActive(link)
                  return (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        onClick={() => setShowMobileMenu(false)}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl font-medium transition min-h-[44px] ${
                          active
                            ? 'bg-blue-50 text-blue-600 font-semibold border-l-4 border-blue-600'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-blue-600'
                        }`}
                      >
                        <span>{link.label}</span>
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowMobileMenu(false)
                onOpenVipModal()
              }}
              className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition min-h-[48px]"
            >
              Join VIP List
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
