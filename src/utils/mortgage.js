export const ANNUAL_PROPERTY_TAX_RATE = 0.0115
export const MONTHLY_HOME_INSURANCE = 145

/**
 * Computes monthly mortgage payment breakdown and reverse buying-power affordability.
 * Uses standard amortization: M = P * r(1+r)^n / ((1+r)^n - 1), with 0% interest handled safely.
 */
export function calculateMortgage({
  homePrice = 950000,
  downPaymentPct = 20,
  interestRate = 6.25,
  loanTermYears = 30,
  targetMonthlyBudget = 5500,
}) {
  const safePrice = Math.max(0, Number(homePrice) || 0)
  const safeDownPct = Math.min(95, Math.max(0, Number(downPaymentPct) || 0))
  const safeRate = Math.max(0, Number(interestRate) || 0)
  const safeYears = Math.max(1, Number(loanTermYears) || 30)
  const safeBudget = Math.max(0, Number(targetMonthlyBudget) || 0)

  const downFraction = safeDownPct / 100
  const downPayment = safePrice * downFraction
  const principal = Math.max(0, safePrice - downPayment)
  const monthlyRate = safeRate / 100 / 12
  const totalPayments = safeYears * 12

  let monthlyRateFactor = 1 / totalPayments
  if (monthlyRate > 0) {
    const compound = Math.pow(1 + monthlyRate, totalPayments)
    monthlyRateFactor = (monthlyRate * compound) / (compound - 1)
  }

  const principalAndInterest = principal * monthlyRateFactor
  const propertyTax = (safePrice * ANNUAL_PROPERTY_TAX_RATE) / 12
  const homeInsurance = safePrice > 0 ? MONTHLY_HOME_INSURANCE : 0
  const totalMonthly = principalAndInterest + propertyTax + homeInsurance

  // Exact algebraic inverse of: B = H * ((1 - d) * k + taxRate/12) + insurance
  const netBudgetForHousing = Math.max(0, safeBudget - MONTHLY_HOME_INSURANCE)
  const monthlyCostPerDollar =
    (1 - downFraction) * monthlyRateFactor + ANNUAL_PROPERTY_TAX_RATE / 12
  const maxHomePrice =
    monthlyCostPerDollar > 0 ? netBudgetForHousing / monthlyCostPerDollar : 0
  const recommendedDown = maxHomePrice * downFraction
  const maxLoan = Math.max(0, maxHomePrice - recommendedDown)

  return {
    downPayment,
    principal,
    principalAndInterest,
    propertyTax,
    homeInsurance,
    totalMonthly,
    maxHomePrice,
    maxLoan,
    recommendedDown,
  }
}
