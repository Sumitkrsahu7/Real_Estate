import { useEffect, useState } from 'react'
import {
  Bath,
  BedDouble,
  Calculator,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Footprints,
  Heart,
  MapPin,
  Maximize2,
  Phone,
  Share2,
  TrainFront,
  X,
} from 'lucide-react'

const PropertyModal = ({
  property,
  isSaved,
  onToggleSave,
  onClose,
  onRequestTour,
  onCalculateMortgage,
}) => {
  const [copied, setCopied] = useState(false)
  const [activeImageIdx, setActiveImageIdx] = useState(0)
  const [touchStartX, setTouchStartX] = useState(null)

  const imageCount = property?.gallery?.length || 1

  useEffect(() => {
    if (!property) return
    setCopied(false)
    setActiveImageIdx(0)
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') {
        setActiveImageIdx((prev) => (prev - 1 + imageCount) % imageCount)
      }
      if (e.key === 'ArrowRight') {
        setActiveImageIdx((prev) => (prev + 1) % imageCount)
      }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [property, onClose, imageCount])

  if (!property) return null

  const images = property.gallery?.length ? property.gallery : [property.image]
  const currentImage = images[activeImageIdx] || property.image

  const handlePrevImage = () => {
    setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleNextImage = () => {
    setActiveImageIdx((prev) => (prev + 1) % images.length)
  }

  const handleShare = async () => {
    const url = `${window.location.origin}${window.location.pathname}?property=${property.id}`
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url)
      }
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="property-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-3xl sm:rounded-3xl max-w-2xl w-full max-h-[92vh] sm:max-h-[88vh] flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Compact Header Image Carousel */}
        <div
          className="relative h-48 sm:h-56 shrink-0 bg-slate-200 select-none"
          onTouchStart={(e) => setTouchStartX(e.touches[0]?.clientX ?? null)}
          onTouchEnd={(e) => {
            if (touchStartX === null) return
            const diff = (e.changedTouches[0]?.clientX ?? touchStartX) - touchStartX
            if (diff > 40) handlePrevImage()
            if (diff < -40) handleNextImage()
            setTouchStartX(null)
          }}
        >
          <img
            src={currentImage}
            alt={`${property.title} photo ${activeImageIdx + 1}`}
            onError={(e) => {
              if (property.fallbackImage && e.currentTarget.src !== property.fallbackImage) {
                e.currentTarget.src = property.fallbackImage
              }
            }}
            className="w-full h-full object-cover transition-opacity duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/25 pointer-events-none" />

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrevImage}
                aria-label="Previous property photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-md transition min-w-[36px] min-h-[36px] flex items-center justify-center"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextImage}
                aria-label="Next property photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-md transition min-w-[36px] min-h-[36px] flex items-center justify-center"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-slate-950/75 text-white text-[11px] font-medium">
                {activeImageIdx + 1} / {images.length}
              </span>
            </>
          )}

          <div className="absolute top-3 right-3 flex items-center gap-2">
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share property link"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/95 hover:bg-white text-slate-800 text-xs font-semibold shadow-md transition min-h-[36px]"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{copied ? 'Copied!' : 'Share'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close property details"
              className="p-2 rounded-full bg-white/95 hover:bg-white text-slate-800 shadow-md transition min-w-[36px] min-h-[36px] flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-blue-600 text-white text-xs font-semibold">
              {property.status}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/95 text-slate-800 text-xs font-semibold">
              Built {property.yearBuilt}
            </span>
            {property.openHouse && (
              <span className="px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-semibold">
                Open House: {property.openHouse}
              </span>
            )}
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
            <div>
              <h3 id="property-modal-title" className="text-xl sm:text-2xl font-bold text-slate-900">
                {property.title}
              </h3>
              <p className="inline-flex items-center gap-1.5 text-slate-600 text-xs sm:text-sm mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                <span>{property.location}</span>
              </p>
            </div>
            <div className="sm:text-right">
              <p className="text-xl sm:text-2xl font-bold text-blue-600">{property.price}</p>
              <p className="text-xs text-slate-500">
                ${Math.round(property.priceValue / property.sqft)}/sqft ·{' '}
                {property.hoaMonthly > 0 ? `HOA $${property.hoaMonthly}/mo` : 'No HOA'}
              </p>
            </div>
          </div>

          {/* Key Specs */}
          <div className="grid grid-cols-4 gap-2">
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
              <p className="text-[11px] text-slate-500 flex items-center gap-1">
                <BedDouble className="w-3 h-3" /> Beds
              </p>
              <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">{property.beds}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
              <p className="text-[11px] text-slate-500 flex items-center gap-1">
                <Bath className="w-3 h-3" /> Baths
              </p>
              <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">{property.baths}</p>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
              <p className="text-[11px] text-slate-500 flex items-center gap-1">
                <Maximize2 className="w-3 h-3" /> Area
              </p>
              <p className="text-sm sm:text-base font-bold text-slate-900 mt-0.5">
                {property.sqft.toLocaleString()}
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/70">
              <p className="text-[11px] text-slate-500">Lot</p>
              <p className="text-xs sm:text-sm font-bold text-slate-900 mt-1 truncate">
                {property.lotSize}
              </p>
            </div>
          </div>

          {/* Neighborhood Scores (Real-World Insight) */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-blue-50/70 border border-blue-100">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700">
                <Footprints className="w-3.5 h-3.5 text-blue-600" /> Walk Score
              </span>
              <span className="text-xs font-bold text-blue-700">{property.walkScore}/100</span>
            </div>
            <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-50/70 border border-emerald-100">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700">
                <TrainFront className="w-3.5 h-3.5 text-emerald-600" /> Transit Score
              </span>
              <span className="text-xs font-bold text-emerald-700">{property.transitScore}/100</span>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-1">
              Architectural Overview
            </h4>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{property.description}</p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900 mb-2">
              Key Amenities
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {property.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 px-3 py-1.5 rounded-lg"
                >
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Listing Advisor
              </p>
              <p className="text-xs sm:text-sm font-bold text-slate-900">
                {property.agent.name}{' '}
                <span className="font-normal text-slate-600">· {property.agent.role}</span>
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700">
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              {property.agent.phone}
            </span>
          </div>
        </div>

        {/* Sticky Footer Action Bar */}
        <div className="p-4 sm:px-6 border-t border-slate-200 bg-white shrink-0 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onRequestTour(property)}
            className="flex-1 min-w-[150px] inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold transition shadow-sm min-h-[44px]"
          >
            <Calendar className="w-4 h-4" />
            Request Tour
          </button>

          <button
            type="button"
            onClick={() => onCalculateMortgage(property.priceValue)}
            className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold transition min-h-[44px]"
          >
            <Calculator className="w-4 h-4" />
            Mortgage
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(property.id)}
            aria-label={isSaved ? 'Remove from saved' : 'Save property'}
            className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-xl border text-xs sm:text-sm font-semibold transition min-h-[44px] ${
              isSaved
                ? 'border-rose-200 bg-rose-50 text-rose-600'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} />
            <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default PropertyModal
