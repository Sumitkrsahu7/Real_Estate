import { useEffect, useMemo, useState } from 'react'
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Header from './components/Header'
import About from './components/About'
import Projects from './components/Projects'
import MortgageCalculator from './components/MortgageCalculator'
import RecentlyClosed from './components/RecentlyClosed'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { Building2, Calendar } from 'lucide-react'
import { Link } from 'react-router-dom'
import PropertyModal from './components/PropertyModal'
import CompareModal from './components/CompareModal'
import SavedDrawer from './components/SavedDrawer'
import VipModal from './components/VipModal'
import AllPropertiesPage from './pages/AllPropertiesPage'
import { projectsData } from './assets/assets'

const STORAGE_SAVED_KEY = 'estate_saved_properties'

function App() {
  const location = useLocation()
  const navigate = useNavigate()

  const [filters, setFilters] = useState({
    query: '',
    type: 'All',
    status: 'All',
    maxPrice: 'any',
    minBeds: 'any',
    sortBy: 'featured',
  })

  const [savedIds, setSavedIds] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  const [compareIds, setCompareIds] = useState([])
  const [selectedProperty, setSelectedProperty] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    const propId = params.get('property')
    return propId ? projectsData.find((p) => p.id === propId) || null : null
  })
  const [isCompareOpen, setIsCompareOpen] = useState(false)
  const [isSavedOpen, setIsSavedOpen] = useState(false)
  const [isVipOpen, setIsVipOpen] = useState(false)
  const [calculatorPrice, setCalculatorPrice] = useState(950000)
  const [tourProperty, setTourProperty] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds))
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [savedIds])

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.replace('#', ''))
      target?.scrollIntoView?.({ behavior: 'smooth' })
    }
  }, [location.pathname, location.hash])

  const savedProperties = useMemo(
    () => projectsData.filter((p) => savedIds.includes(p.id)),
    [savedIds]
  )

  const compareProperties = useMemo(
    () => projectsData.filter((p) => compareIds.includes(p.id)),
    [compareIds]
  )

  const handleToggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const handleToggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id)
      if (prev.length >= 3) return [...prev.slice(1), id]
      return [...prev, id]
    })
  }

  const handleQuickSearch = ({ query, type, maxPrice }) => {
    setFilters((prev) => ({
      ...prev,
      query,
      type,
      maxPrice,
    }))
  }

  const handleRequestTour = (property) => {
    setSelectedProperty(null)
    setTourProperty(property)
    if (location.pathname !== '/') {
      navigate('/#Contact')
      return
    }
    const contactEl = document.getElementById('Contact')
    contactEl?.scrollIntoView?.({ behavior: 'smooth' })
  }

  const handleCalculateMortgage = (priceValue) => {
    setSelectedProperty(null)
    setCalculatorPrice(priceValue)
    if (location.pathname !== '/') {
      navigate('/#Calculator')
      return
    }
    const calcEl = document.getElementById('Calculator')
    calcEl?.scrollIntoView?.({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-50 text-slate-900">
      <Navbar
        savedCount={savedIds.length}
        onOpenSaved={() => setIsSavedOpen(true)}
        onOpenVipModal={() => setIsVipOpen(true)}
      />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Header onQuickSearch={handleQuickSearch} />
                <About />
                <Projects
                  filters={filters}
                  onFiltersChange={setFilters}
                  savedIds={savedIds}
                  onToggleSave={handleToggleSave}
                  compareIds={compareIds}
                  onToggleCompare={handleToggleCompare}
                  onOpenCompare={() => setIsCompareOpen(true)}
                  onSelectProperty={setSelectedProperty}
                  limitToTwoRows={true}
                />
                <MortgageCalculator
                  homePrice={calculatorPrice}
                  onHomePriceChange={setCalculatorPrice}
                />
                <RecentlyClosed />
                <Testimonials />
                <Contact preselectedProperty={tourProperty} />
              </>
            }
          />
          <Route
            path="/properties"
            element={
              <AllPropertiesPage
                filters={filters}
                onFiltersChange={setFilters}
                savedIds={savedIds}
                onToggleSave={handleToggleSave}
                compareIds={compareIds}
                onToggleCompare={handleToggleCompare}
                onOpenCompare={() => setIsCompareOpen(true)}
                onSelectProperty={setSelectedProperty}
              />
            }
          />
          <Route
            path="*"
            element={
              <>
                <Header onQuickSearch={handleQuickSearch} />
                <About />
                <Projects
                  filters={filters}
                  onFiltersChange={setFilters}
                  savedIds={savedIds}
                  onToggleSave={handleToggleSave}
                  compareIds={compareIds}
                  onToggleCompare={handleToggleCompare}
                  onOpenCompare={() => setIsCompareOpen(true)}
                  onSelectProperty={setSelectedProperty}
                  limitToTwoRows={true}
                />
                <MortgageCalculator
                  homePrice={calculatorPrice}
                  onHomePriceChange={setCalculatorPrice}
                />
                <RecentlyClosed />
                <Testimonials />
                <Contact preselectedProperty={tourProperty} />
              </>
            }
          />
        </Routes>
      </main>

      <Footer />

      {/* Sticky Mobile Quick-Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-20 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 py-2.5 flex items-center gap-2.5 shadow-[0_-4px_16px_rgba(15,23,42,0.08)]">
        <Link
          to="/properties"
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-900 text-white text-xs font-semibold min-h-[42px]"
        >
          <Building2 className="w-4 h-4" />
          Browse All Homes
        </Link>
        <a
          href="/#Contact"
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-blue-600 text-white text-xs font-semibold min-h-[42px]"
        >
          <Calendar className="w-4 h-4" />
          Book Tour
        </a>
      </div>

      <PropertyModal
        property={selectedProperty}
        isSaved={selectedProperty ? savedIds.includes(selectedProperty.id) : false}
        onToggleSave={handleToggleSave}
        onClose={() => setSelectedProperty(null)}
        onRequestTour={handleRequestTour}
        onCalculateMortgage={handleCalculateMortgage}
      />

      <CompareModal
        properties={isCompareOpen ? compareProperties : []}
        onClose={() => setIsCompareOpen(false)}
        onRemove={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
      />

      <SavedDrawer
        isOpen={isSavedOpen}
        properties={savedProperties}
        onClose={() => setIsSavedOpen(false)}
        onRemove={handleToggleSave}
        onClearAll={() => setSavedIds([])}
        onSelectProperty={setSelectedProperty}
      />

      <VipModal isOpen={isVipOpen} onClose={() => setIsVipOpen(false)} />
    </div>
  )
}

export default App
