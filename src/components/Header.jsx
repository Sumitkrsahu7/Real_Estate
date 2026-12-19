import { useState } from 'react'
import { ArrowRight, MapPin, Search } from 'lucide-react'
import Reveal from './Reveal'

const Header = ({ onQuickSearch }) => {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All')
  const [maxPrice, setMaxPrice] = useState('any')

  const handleSubmit = (e) => {
    e.preventDefault()
    onQuickSearch({ query, type, maxPrice })
    const projectsEl = document.getElementById('Projects')
    projectsEl?.scrollIntoView?.({ behavior: 'smooth' })
  }

  return (
    <section
      id="Header"
      className="relative min-h-[78vh] sm:min-h-[84vh] bg-cover bg-center flex items-center w-full overflow-hidden pt-20 pb-10 sm:pt-24 sm:pb-12"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-24 text-center text-white relative z-10">
        <Reveal>
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-xs font-medium tracking-wide uppercase mb-4">
            <MapPin className="w-3.5 h-3.5 text-blue-300" />
            Curated Architectural Residences
          </span>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold max-w-4xl mx-auto leading-[1.1] tracking-tight">
            Explore homes that fit your dreams
          </h1>

          <p className="mt-3.5 text-sm sm:text-base md:text-lg text-slate-200 max-w-2xl mx-auto leading-relaxed">
            Thoughtfully designed villas, urban penthouses, and modern family homes
            across premier neighborhoods—backed by transparent pricing and private tours.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <form
            onSubmit={handleSubmit}
            className="mt-7 sm:mt-8 max-w-4xl mx-auto bg-white rounded-2xl p-2.5 sm:p-3 shadow-2xl grid grid-cols-1 md:grid-cols-4 gap-2 sm:gap-2.5 text-left text-slate-800"
          >
            <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 min-h-[44px]">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="City, neighborhood, or title..."
                aria-label="Search by city, neighborhood, or property title"
                className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
            </div>

            <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 min-h-[44px] flex items-center">
              <label htmlFor="hero-type" className="sr-only">
                Property Type
              </label>
              <select
                id="hero-type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full bg-transparent text-sm text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="All">All Property Types</option>
                <option value="Modern Home">Modern Home</option>
                <option value="Villa">Villa</option>
                <option value="Penthouse">Penthouse</option>
                <option value="Townhouse">Townhouse</option>
              </select>
            </div>

            <div className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80 min-h-[44px] flex items-center">
              <label htmlFor="hero-budget" className="sr-only">
                Maximum Budget
              </label>
              <select
                id="hero-budget"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                className="w-full bg-transparent text-sm text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="any">Any Budget</option>
                <option value="900000">Up to $900,000</option>
                <option value="1250000">Up to $1,250,000</option>
                <option value="1700000">Up to $1,700,000</option>
                <option value="2200000">Up to $2,200,000</option>
              </select>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-semibold text-sm px-6 py-2.5 rounded-xl transition shadow-md shadow-blue-600/20 min-h-[44px]"
            >
              <span>Search Homes</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <a
              href="#Projects"
              className="border border-white/60 hover:bg-white/10 active:scale-[0.98] text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition min-h-[44px] inline-flex items-center"
            >
              Browse Featured Homes
            </a>
            <a
              href="#Contact"
              className="bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition shadow-lg shadow-blue-600/25 min-h-[44px] inline-flex items-center"
            >
              Schedule a Private Tour
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default Header
