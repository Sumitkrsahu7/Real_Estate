import { CheckCircle2, Clock } from 'lucide-react'
import { recentlyClosedData } from '../assets/assets'
import Reveal from './Reveal'

const RecentlyClosed = () => {
  return (
    <section className="py-10 sm:py-12 px-4 sm:px-6 md:px-12 lg:px-24 bg-slate-50 border-t border-slate-200/70">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
              Illustrative Demo Track Record
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Recently Closed Residences (Sample Data)
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md">
            Fictional sample closings included solely for static portfolio demonstration—not actual historical brokerage transactions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {recentlyClosedData.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 70}>
              <article className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm flex items-center gap-4 p-3.5">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-24 h-24 rounded-xl object-cover shrink-0 bg-slate-200"
                />
                <div className="min-w-0 flex-1">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" /> Closed
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 mt-1 truncate">{item.title}</h3>
                  <p className="text-xs text-slate-500 truncate">{item.location}</p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100">
                    <span className="text-sm font-bold text-slate-900">{item.soldPrice}</span>
                    <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                      <Clock className="w-3 h-3" /> {item.daysOnMarket} days
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default RecentlyClosed
