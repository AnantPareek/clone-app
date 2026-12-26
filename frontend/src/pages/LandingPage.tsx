import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import HowItWorks from '../components/landing/HowItWorks'
import DashboardCTA from '../components/landing/DashboardCTA'
import Footer from '../components/landing/Footer'

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-surface font-body">
      <Header />
      
      <main className="pt-16">
        <Hero />
        <HowItWorks />
        <DashboardCTA />
      </main>

      <Footer />
    </div>
  )
}

export default LandingPage
