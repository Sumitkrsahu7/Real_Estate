import { Quote } from 'lucide-react'
import { assets, testimonialsData } from '../assets/assets'
import Reveal from './Reveal'

const Testimonials = () => {
  return (
    <section
      id="Testimonials"
      className="py-10 sm:py-12 md:py-14 px-4 sm:px-6 md:px-12 lg:px-24 container mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            Client Stories (Demo Portfolio)
          </span>
          <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Trusted by discerning buyers
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 max-w-md">
          Sample buyer journeys illustrating how our advisors guide clients from discovery to closing.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
        {testimonialsData.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 70}>
            <article className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition flex flex-col h-full">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1" aria-label={`Rated ${item.rating} out of 5 stars`}>
                  {Array.from({ length: item.rating }).map((_, starIdx) => (
                    <img
                      key={starIdx}
                      src={assets.star_icon}
                      alt=""
                      aria-hidden="true"
                      className="w-3.5 h-3.5"
                    />
                  ))}
                </div>
                <Quote className="w-5 h-5 text-blue-100 fill-blue-50" aria-hidden="true" />
              </div>

              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed flex-1">
                &ldquo;{item.text}&rdquo;
              </p>

              <div className="flex items-center gap-3 mt-5 pt-4 border-t border-slate-100">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-slate-100 shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 truncate">{item.name}</h3>
                  <p className="text-xs text-slate-500 truncate">{item.title}</p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
