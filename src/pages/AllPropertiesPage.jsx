import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, LayoutGrid, Map as MapIcon, MapPin } from 'lucide-react'
import Projects from '../components/Projects'
import PropertyMap from '../components/PropertyMap'
import { projectsData } from '../assets/assets'

const CITIES = ['All', 'Los Angeles', 'San Francisco', 'Chicago', 'Austin', 'Miami', 'Seattle', 'New York', 'Denver']
const STATUSES = ['All', 'Featured', 'New Listing', 'Open House', 'Available']

const AllPropertiesPage = ({
  filters,
  onFiltersChange,
  savedIds,
  onToggleSave,
  compareIds,
  onToggleCompare,
  onOpenCompare,
  onSelectProperty,
}) => {
  const [viewMode, setViewMode] = useState('grid') // 'grid' | 'map'

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const mapProperties = useMemo(() => {
    const queryLower = filters.query.trim().toLowerCase()
    const maxBudget = filters.maxPrice === 'any' ? Infinity : Number(filters.maxPrice)
    const minBeds = filters.minBeds === 'any' ? 0 : Number(filters.minBeds)

    return projectsData.filter((item) => {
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
  }, [filters])

  return (
    <div className="pt-16 sm:pt-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-24 pt-4 pb-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 py-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div
            className="inline-flex p-1 rounded-xl bg-white border border-slate-200 shadow-sm"
            role="group"
            aria-label="Catalog view mode"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                viewMode === 'grid'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                viewMode === 'map'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              Map ({mapProperties.length})
            </button>
          </div>
        </div>

        <div className="mt-3 flex flex-col gap-2.5">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by city">
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 mr-1">
              <MapPin className="w-3.5 h-3.5 text-blue-600" /> Markets:
            </span>
            {CITIES.map((city) => {
              const isSelected =
                city === 'All' ? filters.query === '' : filters.query.toLowerCase() === city.toLowerCase()
              return (
                <button
                  key={city}
                  type="button"
                  onClick={() =>
                    onFiltersChange({ ...filters, query: city === 'All' ? '' : city })
                  }
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition min-h-[34px] ${
                    isSelected
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {city}
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by listing status">
            <span className="text-xs font-semibold text-slate-500 mr-1">Status:</span>
            {STATUSES.map((status) => {
              const active = (filters.status || 'All') === status
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => onFiltersChange({ ...filters, status })}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition min-h-[34px] ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {status}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {viewMode === 'map' && (
        <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-24 pb-6">
          <PropertyMap properties={mapProperties} onSelectProperty={onSelectProperty} />
        </div>
      )}

      <Projects
        filters={filters}
        onFiltersChange={onFiltersChange}
        savedIds={savedIds}
        onToggleSave={onToggleSave}
        compareIds={compareIds}
        onToggleCompare={onToggleCompare}
        onOpenCompare={onOpenCompare}
        onSelectProperty={onSelectProperty}
        limitToTwoRows={false}
      />
    </div>
  )
}

export default AllPropertiesPage
