import { useEffect } from 'react'
import { X } from 'lucide-react'

const CompareModal = ({ properties, onClose, onRemove }) => {
  useEffect(() => {
    if (!properties.length) return
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [properties.length, onClose])

  if (!properties.length) return null

  const rows = [
    { label: 'Price', render: (p) => <span className="font-bold text-blue-600">{p.price}</span> },
    { label: 'Location', render: (p) => p.location },
    { label: 'Type', render: (p) => p.type },
    { label: 'Bedrooms', render: (p) => p.beds },
    { label: 'Bathrooms', render: (p) => p.baths },
    { label: 'Living Area', render: (p) => `${p.sqft.toLocaleString()} sq ft` },
    { label: 'Price / Sq Ft', render: (p) => `$${Math.round(p.priceValue / p.sqft)}/sqft` },
    { label: 'Year Built', render: (p) => p.yearBuilt },
    { label: 'Lot / Outdoor', render: (p) => p.lotSize },
    { label: 'HOA Fee', render: (p) => (p.hoaMonthly > 0 ? `$${p.hoaMonthly}/mo` : 'None') },
    { label: 'Walk Score', render: (p) => `${p.walkScore}/100` },
  ]

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Compare selected properties"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-3xl sm:rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 sm:p-6 border-b border-slate-200 flex items-center justify-between shrink-0">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900">Property Comparison</h3>
            <p className="text-xs sm:text-sm text-slate-500">Side-by-side specifications for your shortlisted homes</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="p-2 rounded-full hover:bg-slate-100 text-slate-500 min-w-[40px] min-h-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-auto p-5 sm:p-6 flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="py-3 pr-4 text-xs font-semibold uppercase tracking-wider text-slate-500 w-36">
                  Feature
                </th>
                {properties.map((p) => (
                  <th key={p.id} className="py-3 px-4 min-w-[180px]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-900 text-sm">{p.title}</span>
                      <button
                        type="button"
                        onClick={() => onRemove(p.id)}
                        className="text-xs text-slate-400 hover:text-rose-600"
                      >
                        Remove
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {rows.map((row) => (
                <tr key={row.label}>
                  <td className="py-3 pr-4 font-medium text-slate-500">{row.label}</td>
                  {properties.map((p) => (
                    <td key={p.id} className="py-3 px-4">
                      {row.render(p)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default CompareModal
