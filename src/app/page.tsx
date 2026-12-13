'use client'

import React from 'react'
import Hero from '@/components/Hero'
import BentoGrid from '@/components/BentoGrid'
import RAGPipeline from '@/components/RAGPipeline'
import InteractiveSkills from '@/components/InteractiveSkills'
import ProjectSpotlight from '@/components/ProjectSpotlight'
import ContactSection from '@/components/ContactSection'

export default function Home() {
  return (
    <main>
      <Hero />
      <BentoGrid />
      <RAGPipeline />
      <InteractiveSkills />
      <ProjectSpotlight />
      <ContactSection />
    </main>
  )
}
