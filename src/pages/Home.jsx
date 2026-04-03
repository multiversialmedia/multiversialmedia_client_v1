import React from 'react'
import Hero from '../components/hero_components/hero'
import NicheEcosystem from '../components/hero_components/niche'
import TheEngine from '../components/hero_components/engine'
import NetworkDistribution from '../components/hero_components/network'
import CTA from '../components/hero_components/cta'

const Home = () => {
  return (
    <div>
      <Hero />
      <NicheEcosystem />
      <TheEngine />
      <NetworkDistribution />
      <CTA />
    </div>
  )
}

export default Home
