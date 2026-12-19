import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, it, expect, beforeEach } from 'vitest'
import App from './App'
import { projectsData } from './assets/assets'
import { calculateMortgage } from './utils/mortgage'

const renderApp = (initialRoute = '/') =>
  render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <App />
    </MemoryRouter>
  )

describe('Property Dataset Integrity', () => {
  it('contains 12 properties with unique IDs, unique primary images, 3-photo galleries, and valid coordinates', () => {
    expect(projectsData).toHaveLength(12)

    const ids = new Set(projectsData.map((p) => p.id))
    const primaryImages = new Set(projectsData.map((p) => p.image))
    const coords = new Set(projectsData.map((p) => `${p.lat},${p.lng}`))

    expect(ids.size).toBe(12)
    expect(primaryImages.size).toBe(12)
    expect(coords.size).toBe(12)

    projectsData.forEach((p) => {
      expect(p.priceValue).toBeGreaterThan(0)
      expect(p.beds).toBeGreaterThan(0)
      expect(p.baths).toBeGreaterThan(0)
      expect(p.sqft).toBeGreaterThan(0)
      expect(p.gallery).toHaveLength(3)
      expect(p.agent?.name).toBeTruthy()
    })
  })
})

describe('Mortgage & Affordability Math', () => {
  it('computes standard amortization accurately', () => {
    const res = calculateMortgage({
      homePrice: 1000000,
      downPaymentPct: 20,
      interestRate: 6,
      loanTermYears: 30,
    })
    expect(res.principal).toBe(800000)
    expect(res.principalAndInterest).toBeCloseTo(4796.4, 1)
    expect(res.propertyTax).toBeCloseTo(958.33, 1)
    expect(res.homeInsurance).toBe(145)
  })

  it('handles 0% interest loans without NaN or Infinity', () => {
    const res = calculateMortgage({
      homePrice: 600000,
      downPaymentPct: 20,
      interestRate: 0,
      loanTermYears: 20,
    })
    expect(res.principal).toBe(480000)
    expect(res.principalAndInterest).toBeCloseTo(2000, 2)
  })

  it('computes Buying Power as an exact algebraic inverse of Monthly Payment', () => {
    const targetMonthlyBudget = 6500
    const buyPower = calculateMortgage({
      downPaymentPct: 20,
      interestRate: 6.25,
      loanTermYears: 30,
      targetMonthlyBudget,
    })
    const verify = calculateMortgage({
      homePrice: buyPower.maxHomePrice,
      downPaymentPct: 20,
      interestRate: 6.25,
      loanTermYears: 30,
    })
    expect(verify.totalMonthly).toBeCloseTo(targetMonthlyBudget, 1)
  })

  it('prevents negative or NaN results on zero inputs', () => {
    const res = calculateMortgage({
      homePrice: 0,
      downPaymentPct: 20,
      interestRate: 0,
      loanTermYears: 30,
      targetMonthlyBudget: 100,
    })
    expect(res.totalMonthly).toBe(0)
    expect(res.maxHomePrice).toBe(0)
    expect(Number.isNaN(res.totalMonthly)).toBe(false)
    expect(Number.isNaN(res.maxHomePrice)).toBe(false)
  })
})

describe('Estate Static Real Estate Application', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('renders hero, 2-row property preview (6 of 12), and Explore All button', () => {
    renderApp('/')

    expect(
      screen.getByRole('heading', { name: /explore homes that fit your dreams/i })
    ).toBeInTheDocument()
    expect(screen.getByText(/Showing/i)).toHaveTextContent(
      'Showing 6 of 12 matching properties (2-row preview)'
    )
    expect(screen.getByRole('link', { name: /Explore All 12 Properties/i })).toBeInTheDocument()
    expect(screen.getByText(/Mortgage & Affordability Estimator/i)).toBeInTheDocument()
    expect(screen.getByText(/Recently Closed Residences \(Sample Data\)/i)).toBeInTheDocument()
    expect(screen.getByText(/Donald Jackman/i)).toBeInTheDocument()
  })

  it('renders all 12 properties on the /properties catalog page and marks Properties nav active', () => {
    renderApp('/properties')

    const propsNav = screen.getByRole('link', { name: 'Properties' })
    expect(propsNav).toHaveAttribute('aria-current', 'page')
    expect(screen.getByText(/Showing/i)).toHaveTextContent('Showing 12 of 12 matching properties')
    expect(screen.getByRole('heading', { name: 'Mercer Loft Penthouse' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Lakefront Glass Suite' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Map \(12\)/i })).toBeInTheDocument()
  })

  it('switches MortgageCalculator to Buying Power affordability tab', () => {
    renderApp('/')

    fireEvent.click(screen.getByRole('tab', { name: 'Buying Power' }))
    expect(screen.getByText(/Estimated Max Home Price/i)).toBeInTheDocument()
  })

  it('filters properties by property type', () => {
    renderApp('/properties')

    const penthouseBtn = screen.getByRole('button', { name: 'Penthouse' })
    fireEvent.click(penthouseBtn)

    expect(screen.getByText(/Showing/i)).toHaveTextContent('Showing 3 of 3 matching properties')
    expect(screen.getByRole('heading', { name: 'Serenity Penthouse' })).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Skyline Haven' })).not.toBeInTheDocument()
  })

  it('saves a property to favorites and persists in localStorage', () => {
    renderApp('/')

    const saveBtn = screen.getByRole('button', { name: /Save Skyline Haven/i })
    fireEvent.click(saveBtn)

    expect(
      screen.getAllByRole('button', { name: /View saved properties \(1\)/i }).length
    ).toBeGreaterThanOrEqual(1)
    expect(JSON.parse(localStorage.getItem('estate_saved_properties'))).toEqual(['skyline-haven'])
  })

  it('opens property details modal, cycles gallery carousel, and triggers tour prefill', () => {
    renderApp('/')

    const viewButtons = screen.getAllByRole('button', { name: /View Details/i })
    fireEvent.click(viewButtons[0])

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByText('1 / 3')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Next property photo/i }))
    expect(screen.getByText('2 / 3')).toBeInTheDocument()

    expect(screen.getByText(/Walk Score/i)).toBeInTheDocument()
    expect(screen.getByText(/Transit Score/i)).toBeInTheDocument()

    const requestTourBtn = screen.getByRole('button', { name: /Request Tour/i })
    fireEvent.click(requestTourBtn)

    const messageBox = screen.getByLabelText(/Message \*/i)
    expect(messageBox.value).toContain('Skyline Haven')
  })

  it('validates contact form and records demo submission', async () => {
    renderApp('/')

    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }))
    expect(screen.getByText(/Please enter your full name\./i)).toBeInTheDocument()

    fireEvent.change(screen.getByLabelText(/Your Name \*/i), { target: { value: 'Jordan Lee' } })
    fireEvent.change(screen.getByLabelText(/Your Email \*/i), { target: { value: 'jordan@example.com' } })
    fireEvent.change(screen.getByLabelText(/Message \*/i), {
      target: { value: 'Interested in scheduling a weekend tour.' },
    })

    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }))

    expect(await screen.findByText(/Tour Request Recorded/i)).toBeInTheDocument()
  })
})
