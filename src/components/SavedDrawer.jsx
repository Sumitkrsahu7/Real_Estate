import { useEffect } from 'react'
import { Heart, MapPin, Trash2, X } from 'lucide-react'

const SavedDrawer = ({ isOpen, properties, onClose, onRemove, onClearAll, onSelectProperty }) => {
  useEffect(() => {
    if (!isOpen) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Saved properties"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            <h3 className="text-lg font-bold text-slate-900">Saved Properties ({properties.length})</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved properties"
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {properties.length === 0 ? (
            <div className="text-center py-16">
              <Heart className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="font-semibold text-slate-800">No saved properties yet</p>
              <p className="text-sm text-slate-500 mt-1">
                Click the heart icon on any listing to bookmark it here for quick access.
              </p>
            </div>
          ) : (
            properties.map((property) => (
              <div
                key={property.id}
                className="flex gap-4 p-3 rounded-2xl border border-slate-200 hover:border-blue-300 transition bg-slate-50/50"
              >
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-20 h-20 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-slate-900 text-sm truncate">{property.title}</h4>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5 truncate">
                    <MapPin className="w-3 h-3 text-blue-600 shrink-0" />
                    {property.location}
                  </p>
                  <p className="text-sm font-bold text-blue-600 mt-1">{property.price}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <button
                      type="button"
                      onClick={() => {
                        onClose()
                        onSelectProperty(property)
                      }}
                      className="text-xs font-semibold text-slate-800 hover:text-blue-600"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(property.id)}
                      className="text-xs text-rose-600 hover:text-rose-700 inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {properties.length > 0 && (
          <div className="p-6 border-t border-slate-200">
            <button
              type="button"
              onClick={onClearAll}
              className="w-full py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
            >
              Clear All Saved
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default SavedDrawer
