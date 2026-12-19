import { useMemo, useState } from 'react'
import { Calculator } from 'lucide-react'
import { calculateMortgage } from '../utils/mortgage'

const LOAN_TERMS = [15, 20, 30]

const MortgageCalculator = ({ homePrice, onHomePriceChange }) => {
  const [mode, setMode] = useState('payment') // 'payment' | 'affordability'
  const [downPaymentPct, setDownPaymentPct] = useState(20)
  const [interestRate, setInterestRate] = useState(6.25)
  const [loanTermYears, setLoanTermYears] = useState(30)
  const [targetMonthlyBudget, setTargetMonthlyBudget] = useState(5500)

  const summary = useMemo(
    () =>
      calculateMortgage({
        homePrice,
        downPaymentPct,
        interestRate,
        loanTermYears,
        targetMonthlyBudget,
      }),
    [homePrice, downPaymentPct, interestRate, loanTermYears, targetMonthlyBudget]
  )

  const piShare =
    summary.totalMonthly > 0
      ? Math.round((summary.principalAndInterest / summary.totalMonthly) * 100)
      : 0
  const taxShare =
    summary.totalMonthly > 0
      ? Math.round((summary.propertyTax / summary.totalMonthly) * 100)
      : 0

  return (
    <section
      id="Calculator"
      className="py-10 sm:py-12 md:py-14 px-4 sm:px-6 md:px-12 lg:px-24 bg-slate-900 text-white"
    >
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-blue-400">
              <Calculator className="w-3.5 h-3.5" />
              Financial Planning Tool
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight">
              Mortgage &amp; Affordability Estimator
            </h2>
          </div>

          <div
            className="inline-flex p-1 rounded-xl bg-slate-800 border border-slate-700 self-start md:self-auto"
            role="tablist"
            aria-label="Calculator mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'payment'}
              onClick={() => setMode('payment')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                mode === 'payment'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Monthly Payment
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'affordability'}
              onClick={() => setMode('affordability')}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                mode === 'affordability'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Buying Power
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bg-slate-800/70 border border-slate-700/80 rounded-2xl p-5 sm:p-6 space-y-4">
            {mode === 'payment' ? (
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="calc-price" className="font-medium text-slate-200">
                    Home Price
                  </label>
                  <span className="font-bold text-white">${homePrice.toLocaleString()}</span>
                </div>
                <input
                  id="calc-price"
                  type="range"
                  min={300000}
                  max={2500000}
                  step={25000}
                  value={homePrice}
                  onChange={(e) => onHomePriceChange(Number(e.target.value))}
                  className="w-full accent-blue-500 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>$300k</span>
                  <span>$2.5M</span>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="calc-budget" className="font-medium text-slate-200">
                    Target Monthly Budget
                  </label>
                  <span className="font-bold text-white">
                    ${targetMonthlyBudget.toLocaleString()}/mo
                  </span>
                </div>
                <input
                  id="calc-budget"
                  type="range"
                  min={2000}
                  max={18000}
                  step={250}
                  value={targetMonthlyBudget}
                  onChange={(e) => setTargetMonthlyBudget(Number(e.target.value))}
                  className="w-full accent-blue-500 cursor-pointer"
                />
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>$2,000/mo</span>
                  <span>$18,000/mo</span>
                </div>
              </div>
            )}

            <div>
              <div className="flex justify-between text-sm mb-2">
                <label htmlFor="calc-down" className="font-medium text-slate-200">
                  Down Payment ({downPaymentPct}%)
                </label>
                <span className="font-bold text-white">
                  $
                  {Math.round(
                    mode === 'payment' ? summary.downPayment : summary.recommendedDown
                  ).toLocaleString()}
                </span>
              </div>
              <input
                id="calc-down"
                type="range"
                min={5}
                max={50}
                step={1}
                value={downPaymentPct}
                onChange={(e) => setDownPaymentPct(Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>5%</span>
                <span>50%</span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <label htmlFor="calc-rate" className="font-medium text-slate-200">
                  Interest Rate (APR)
                </label>
                <span className="font-bold text-white">{interestRate.toFixed(2)}%</span>
              </div>
              <input
                id="calc-rate"
                type="range"
                min={3.0}
                max={10.0}
                step={0.125}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-1">
                <span>3.0%</span>
                <span>10.0%</span>
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-slate-200 mb-2.5">Loan Term</p>
              <div className="grid grid-cols-3 gap-3">
                {LOAN_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setLoanTermYears(term)}
                    className={`py-2.5 rounded-xl text-sm font-semibold transition border min-h-[44px] ${
                      loanTermYears === term
                        ? 'bg-blue-600 border-blue-500 text-white'
                        : 'bg-slate-900/60 border-slate-700 text-slate-300 hover:bg-slate-900'
                    }`}
                  >
                    {term} Years
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white text-slate-900 rounded-2xl p-5 sm:p-6 flex flex-col justify-between shadow-2xl">
            {mode === 'payment' ? (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Estimated Monthly Payment
                </p>
                <p className="text-3xl sm:text-4xl font-bold text-slate-900 mt-1.5">
                  ${Math.round(summary.totalMonthly).toLocaleString()}
                  <span className="text-base font-normal text-slate-500">/mo</span>
                </p>

                <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden flex my-5">
                  <div
                    className="bg-blue-600 h-full"
                    style={{ width: `${piShare}%` }}
                    title="Principal & Interest"
                  />
                  <div
                    className="bg-emerald-500 h-full"
                    style={{ width: `${taxShare}%` }}
                    title="Property Tax"
                  />
                  <div className="bg-amber-400 h-full flex-1" title="Home Insurance" />
                </div>

                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-slate-600">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                      Principal &amp; Interest
                    </span>
                    <span className="font-semibold text-slate-900">
                      ${Math.round(summary.principalAndInterest).toLocaleString()}/mo
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-slate-600">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      Est. Property Tax (1.15%)
                    </span>
                    <span className="font-semibold text-slate-900">
                      ${Math.round(summary.propertyTax).toLocaleString()}/mo
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-slate-600">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      Homeowners Insurance
                    </span>
                    <span className="font-semibold text-slate-900">
                      ${summary.homeInsurance}/mo
                    </span>
                  </div>

                  <div className="pt-3 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-slate-600">Total Loan Principal</span>
                    <span className="font-bold text-slate-900">
                      ${Math.round(summary.principal).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Estimated Max Home Price
                </p>
                <p className="text-3xl sm:text-4xl font-bold text-blue-600 mt-1.5">
                  ${Math.round(summary.maxHomePrice).toLocaleString()}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Based on ${targetMonthlyBudget.toLocaleString()}/mo target budget including est. tax &amp; insurance
                </p>

                <div className="space-y-3 text-sm mt-6 pt-5 border-t border-slate-200">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Estimated Loan Amount</span>
                    <span className="font-semibold text-slate-900">
                      ${Math.round(summary.maxLoan).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Down Payment ({downPaymentPct}%)</span>
                    <span className="font-semibold text-slate-900">
                      ${Math.round(summary.recommendedDown).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Term &amp; Rate</span>
                    <span className="font-semibold text-slate-900">
                      {loanTermYears} yrs @ {interestRate.toFixed(2)}%
                    </span>
                  </div>
                </div>
              </div>
            )}

            <a
              href="#Contact"
              className="mt-6 w-full inline-flex items-center justify-center py-3 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition min-h-[44px]"
            >
              Discuss Financing With an Advisor
            </a>
            <p className="mt-3 text-[11px] text-slate-500 text-center leading-snug">
              Estimates only (excludes HOA fees &amp; closing costs). Not a lender pre-approval or financial quote.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MortgageCalculator
