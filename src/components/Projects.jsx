import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpDown,
  Bath,
  BedDouble,
  GitCompareArrows,
  Heart,
  MapPin,
  Maximize2,
  RotateCcw,
  Search,
} from 'lucide-react'
import { projectsData } from '../assets/assets'
import Reveal from './Reveal'

const PROPERTY_TYPES = ['All', 'Modern Home', 'Villa', 'Penthouse', 'Townhouse']
const HOME_PREVIEW_LIMIT = 6

const STATUS_BADGE_CLASSES = {
  Featured: 'bg-blue-600 text-white',
  'New Listing': 'bg-emerald-600 text-white',
  'Open House': 'bg-amber-600 text-white',
  Available: 'bg-slate-900/85 text-white',
}

const Projects = ({
  filters,
  onFiltersChange,
  savedIds,
  onToggleSave,
  compareIds,
  onToggleCompare,
  onOpenCompare,
  onSelectProperty,
  limitToTwoRows = true,
}) => {
  const filteredProperties = useMemo(() => {
    const queryLower = filters.query.trim().toLowerCase()
    const maxBudget = filters.maxPrice === 'any' ? Infinity : Number(filters.maxPrice)
    const minBeds = filters.minBeds === 'any' ? 0 : Number(filters.minBeds)

    const list = projectsData.filter((item) => {
      if (filters.type !== 'All' && item.type !== filters.type) return false
      if (filters.status && filters.status !== 'All' && item.status !== filters.status) return false
      if (item.priceValue > maxBudget) return false
      if (item.beds < minBeds) return false
      if (queryLower) {
        const haystack = `${item.title} ${item.location} ${item.city} ${item.type}`.toLowerCase()
        if (!haystack.includes(queryLower)) return false
      }
      return true
    })

    if (filters.sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceValue - b.priceValue)
    }
    if (filters.sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceValue - a.priceValue)
    }
    if (filters.sortBy === 'sqft-desc') {
      return [...list].sort((a, b) => b.sqft - a.sqft)
    }
    return list
  }, [filters])

  const displayedProperties = limitToTwoRows
    ? filteredProperties.slice(0, HOME_PREVIEW_LIMIT)
    : filteredProperties

  const hasMoreThanTwoRows = limitToTwoRows && filteredProperties.length > HOME_PREVIEW_LIMIT

  const hasActiveFilters =
    filters.query !== '' ||
    filters.type !== 'All' ||
    (filters.status && filters.status !== 'All') ||
    filters.maxPrice !== 'any' ||
    filters.minBeds !== 'any' ||
    filters.sortBy !== 'featured'

  const resetFilters = () => {
    onFiltersChange({
      query: '',
      type: 'All',
      status: 'All',
      maxPrice: 'any',
      minBeds: 'any',
      sortBy: 'featured',
    })
  }

  return (
    <section
      id="Projects"
      className="py-10 sm:py-12 md:py-14 px-4 sm:px-6 md:px-12 lg:px-24 bg-white border-y border-slate-200/70"
    >
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Curated Portfolio
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              {limitToTwoRows ? 'Featured Properties' : 'All Curated Properties'}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 max-w-xl">
              Filter by architecture style, budget, or bedrooms. Save favorites or select up to 3 homes to compare side-by-side.
            </p>
          </div>

          {compareIds.length > 0 && (
            <button
              type="button"
              onClick={onOpenCompare}
              className="inline-flex items-center justify-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition shadow-md min-h-[44px]"
            >
              <GitCompareArrows className="w-4 h-4 text-blue-400" />
              <span>Compare Selected ({compareIds.length}/3)</span>
            </button>
          )}
        </div>

        {/* Filter Bar */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3 sm:p-4 mb-5 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={filters.query}
                onChange={(e) => onFiltersChange({ ...filters, query: e.target.value })}
                placeholder="Search city or property..."
                aria-label="Filter properties by city or name"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 min-h-[44px]"
              />
            </div>

            <select
              value={filters.maxPrice}
              onChange={(e) => onFiltersChange({ ...filters, maxPrice: e.target.value })}
              aria-label="Filter by maximum price"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 min-h-[44px]"
            >
              <option value="any">Max Budget: Any</option>
              <option value="900000">Up to $900,000</option>
              <option value="1250000">Up to $1,250,000</option>
              <option value="1700000">Up to $1,700,000</option>
              <option value="2200000">Up to $2,200,000</option>
            </select>

            <select
              value={filters.minBeds}
              onChange={(e) => onFiltersChange({ ...filters, minBeds: e.target.value })}
              aria-label="Filter by minimum bedrooms"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 min-h-[44px]"
            >
              <option value="any">Bedrooms: Any</option>
              <option value="3">3+ Bedrooms</option>
              <option value="4">4+ Bedrooms</option>
              <option value="5">5+ Bedrooms</option>
            </select>

            <div className="relative">
              <ArrowUpDown className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={filters.sortBy}
                onChange={(e) => onFiltersChange({ ...filters, sortBy: e.target.value })}
                aria-label="Sort properties"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 min-h-[44px]"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="sqft-desc">Area: Largest First</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Property type filter">
              {PROPERTY_TYPES.map((type) => {
                const active = filters.type === type
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => onFiltersChange({ ...filters, type })}
                    className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition min-h-[38px] ${
                      active
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    {type}
                  </button>
                )
              })}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 py-1.5 px-2"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Results Count */}
        <p className="text-xs sm:text-sm text-slate-500 mb-4">
          Showing <span className="font-semibold text-slate-900">{displayedProperties.length}</span> of{' '}
          <span className="font-semibold text-slate-900">{filteredProperties.length}</span> matching properties
          {limitToTwoRows && filteredProperties.length > HOME_PREVIEW_LIMIT ? ' (2-row preview)' : ''}
        </p>

        {/* Property Grid */}
        {displayedProperties.length === 0 ? (
          <div className="text-center py-14 px-6 rounded-3xl bg-slate-50 border border-dashed border-slate-300">
            <p className="text-lg font-semibold text-slate-900">No properties match your current filters</p>
            <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto">
              Try increasing your budget range or clearing the search query to see all available residences.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 px-6 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition min-h-[44px]"
            >
              Show All Properties
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {displayedProperties.map((property, idx) => {
                const isSaved = savedIds.includes(property.id)
                const isCompared = compareIds.includes(property.id)
                return (
                  <Reveal key={property.id} delay={(idx % 3) * 60}>
                    <article
                      className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full"
                    >
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                      <img
                        src={property.image}
                        alt={`${property.title} in ${property.location}`}
                        loading="lazy"
                        onError={(e) => {
                          if (property.fallbackImage && e.currentTarget.src !== property.fallbackImage) {
                            e.currentTarget.src = property.fallbackImage
                          }
                        }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 pr-12">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold shadow-sm ${
                            STATUS_BADGE_CLASSES[property.status] || 'bg-slate-900 text-white'
                          }`}
                        >
                          {property.status}
                        </span>
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white/95 text-slate-800 backdrop-blur-sm">
                          {property.type}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleSave(property.id)}
                        aria-label={isSaved ? `Remove ${property.title} from saved` : `Save ${property.title}`}
                        className="absolute top-3 right-3 p-2.5 rounded-full bg-white/95 hover:bg-white text-slate-700 shadow-sm transition min-w-[40px] min-h-[40px] flex items-center justify-center"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            isSaved ? 'fill-rose-500 text-rose-500' : 'text-slate-600'
                          }`}
                        />
                      </button>
                    </div>

                    <div className="p-4 sm:p-5 flex flex-col flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                            {property.title}
                          </h3>
                          <p className="inline-flex items-center gap-1 text-xs sm:text-sm text-slate-500 mt-0.5 truncate max-w-full">
                            <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                            <span className="truncate">{property.location}</span>
                          </p>
                        </div>
                        <p className="text-base sm:text-lg font-bold text-blue-600 shrink-0">
                          {property.price}
                        </p>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 mt-3 line-clamp-2 flex-1">
                        {property.description}
                      </p>

                      <div className="grid grid-cols-3 gap-2 py-3 my-3.5 border-y border-slate-100 text-xs text-slate-600">
                        <div className="flex items-center gap-1.5">
                          <BedDouble className="w-4 h-4 text-slate-400 shrink-0" />
                          <span>{property.beds} Beds</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Bath className="w-4 h-4 text-slate-400 shrink-0" />
                          <span>{property.baths} Baths</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Maximize2 className="w-4 h-4 text-slate-400 shrink-0" />
                          <span>{property.sqft.toLocaleString()} sqft</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectProperty(property)}
                          className="flex-1 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs sm:text-sm font-semibold transition min-h-[44px]"
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleCompare(property.id)}
                          aria-pressed={isCompared}
                          title={isCompared ? 'Remove from comparison' : 'Add to comparison'}
                          className={`py-2.5 px-3.5 rounded-xl border text-xs font-semibold transition inline-flex items-center gap-1.5 min-h-[44px] ${
                            isCompared
                              ? 'bg-blue-50 border-blue-600 text-blue-700'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <GitCompareArrows className="w-4 h-4" />
                          <span>{isCompared ? 'Added' : 'Compare'}</span>
                        </button>
                      </div>
                    </div>
                    </article>
                  </Reveal>
                )
              })}
            </div>

            {hasMoreThanTwoRows && (
              <div className="mt-8 text-center">
                <Link
                  to="/properties"
                  className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm sm:text-base font-semibold transition shadow-lg shadow-blue-600/20 min-h-[48px]"
                >
                  <span>Explore All {filteredProperties.length} Properties</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}

export default Projects
