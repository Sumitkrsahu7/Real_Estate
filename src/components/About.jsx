import { CheckCircle2 } from 'lucide-react'
import { assets } from '../assets/assets'
import Reveal from './Reveal'

const STATS = [
  { value: '12+', label: 'Years of Excellence' },
  { value: '45+', label: 'Projects Completed' },
  { value: '120+', label: 'Families Housed' },
  { value: '18', label: 'Active Developments' },
]

const HIGHLIGHTS = [
  'Architectural vetting & transparent inspection reports',
  'Direct private tours—in-person or live 4K video walkthrough',
  'Dedicated closing & mortgage advisory support',
]

const About = () => {
  return (
    <section
      id="About"
      className="py-10 sm:py-12 md:py-14 px-4 sm:px-6 md:px-12 lg:px-24 container mx-auto"
    >
      <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
        <Reveal className="w-full lg:w-5/12">
          <div className="relative rounded-2xl overflow-hidden shadow-lg bg-slate-200">
            <img
              src={assets.brand_img}
              alt="Modern architectural residence exterior"
              loading="lazy"
              className="w-full h-[280px] sm:h-[360px] lg:h-[400px] object-cover"
            />
            <div className="absolute bottom-3.5 left-3.5 right-3.5 bg-white/95 backdrop-blur-md rounded-xl p-3.5 shadow-md flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-600">
                  Client Satisfaction
                </p>
                <p className="text-xs sm:text-sm font-semibold text-slate-900">
                  98% Buyer Recommendation Rate
                </p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold shrink-0">
                Verified Portfolio
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={80} className="w-full lg:w-7/12 flex flex-col items-start">
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-600">
            About Our Practice
          </span>
          <h2 className="mt-1.5 text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Architecture-led brokerage built on clarity
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Whether you are acquiring a coastal villa, an urban penthouse, or a modern family
            townhouse, Estate pairs deep neighborhood intelligence with white-glove advisory.
            Every listing is vetted for structural quality, natural light, and long-term value.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full my-6">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-sm"
              >
                <p className="text-2xl sm:text-3xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs text-slate-600 mt-0.5 leading-snug">{stat.label}</p>
              </div>
            ))}
          </div>

          <ul className="space-y-2 mb-6">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <a
            href="#Projects"
            className="inline-flex items-center justify-center bg-slate-900 hover:bg-blue-600 active:scale-[0.98] text-white font-semibold text-sm px-6 py-3 rounded-xl transition shadow-sm min-h-[44px]"
          >
            Explore Featured Listings
          </a>
        </Reveal>
      </div>
    </section>
  )
}

export default About
