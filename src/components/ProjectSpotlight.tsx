'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence, type MotionStyle } from 'framer-motion'
import {
  Github,
  ExternalLink,
  Sparkles,
  ShieldAlert,
  Gamepad2,
  Cpu,
  Check,
  Star,
  MoveHorizontal,
} from 'lucide-react'
import styles from './ProjectSpotlight.module.scss'

type Category = 'all' | 'ai-rag' | 'edtech' | 'security'

interface ProjectItem {
  id: string
  name: string
  category: Exclude<Category, 'all'>
  categoryLabel: string
  tagline: string
  description: string
  accent: string
  icon: React.ElementType
  githubUrl: string
  stars?: number
  language: string
  featured?: boolean
  tech: string[]
  highlights: string[]
}

const projects: ProjectItem[] = [
  {
    id: 'pyduo',
    name: 'PyDuo',
    category: 'edtech',
    categoryLabel: 'Gamified EdTech · React',
    tagline: 'Learn Python, ML & Deep Learning — Duolingo-Style',
    description:
      'A gamified, interactive learning platform featuring Slythe, an animated snake mentor. Makes Python, Machine Learning, and Deep Learning addictive through bite-sized lessons, XP, streaks, and a live coding playground.',
    accent: '#22c55e',
    icon: Gamepad2,
    githubUrl: 'https://github.com/Hamza-Learner/PyDuo',
    stars: 1,
    language: 'TypeScript',
    featured: true,
    tech: ['React 18', 'TypeScript', 'Vite 6', 'TailwindCSS', 'Live Playground'],
    highlights: [
      'Guided by Slythe — interactive animated snake mentor',
      'XP system, daily streaks, and instant lesson feedback',
      'Built-in live coding playground for Python & AI concepts',
    ],
  },
  {
    id: 'deen-ai',
    name: 'DEEN.AI',
    category: 'ai-rag',
    categoryLabel: 'Mobile RAG · NVIDIA NIM',
    tagline: 'Islamic Knowledge Retrieval System powered by NVIDIA NIM',
    description:
      'Specialized Islamic RAG mobile application built with React Native (Expo) and NVIDIA NIM inference, engineered for fast semantic retrieval and grounded knowledge discovery.',
    accent: '#06b6d4',
    icon: Cpu,
    githubUrl: 'https://github.com/Hamza-Learner/deen-ai',
    language: 'TypeScript',
    featured: true,
    tech: ['React Native', 'Expo', 'NVIDIA NIM', 'RAG Architecture'],
    highlights: [
      'Cross-platform Android app via React Native & Expo',
      'Powered by NVIDIA NIM inference endpoints',
      'Clean semantic search and grounded answer synthesis',
    ],
  },
  {
    id: 'promptwar',
    name: 'ScamShield (PromptWar)',
    category: 'security',
    categoryLabel: 'AI Security · Gemini',
    tagline: 'Fake Offer Letter & Phishing Inspector with RDAP Forensics',
    description:
      'Single-page security scanner built for PromptWars x Gen AI Club (Hack2Skill × Google for Developers). Inspects job offer text and URLs, runs RDAP domain forensics, and computes a dynamic Scam Threat Index (0–100%).',
    accent: '#f59e0b',
    icon: ShieldAlert,
    githubUrl: 'https://github.com/Hamza-Learner/PromptWar',
    language: 'TypeScript',
    tech: ['Gemini AI', 'RDAP Forensics', 'TypeScript', 'Threat Scoring'],
    highlights: [
      'Detects advance-fee demands, urgency pressure & domain spoofing',
      'Live RDAP domain registration age & registrar inspection',
      'Computes real-time 0–100% Scam Threat Index',
    ],
  },
]

const filters: { id: Category; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'edtech', label: 'EdTech' },
  { id: 'ai-rag', label: 'AI & RAG' },
  { id: 'security', label: 'Security' },
]

export default function ProjectSpotlight() {
  const [activeFilter, setActiveFilter] = useState<Category>('all')

  const filtered =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter)

  return (
    <section id="projects" className={styles.section} aria-labelledby="projects-heading">
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
      >
        <span className={styles.badge}>
          <Sparkles size={14} />
          <span>Open-Source Showcase</span>
        </span>
        <h2 id="projects-heading" className={styles.sectionTitle}>
          Featured Projects
        </h2>
        <p className={styles.sectionSubtitle}>
          Real-world AI systems, gamified learning tools, and security scanners shipped on GitHub
        </p>

        {/* Interactive Filter Tabs */}
        <div className={styles.filterBar} role="tablist" aria-label="Filter projects by category">
          {filters.map((f) => {
            const isActive = activeFilter === f.id
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.filterBtn} ${isActive ? styles.filterActive : ''}`}
                onClick={() => setActiveFilter(f.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterPill"
                    className={styles.filterPillBg}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={styles.filterLabel}>{f.label}</span>
              </button>
            )
          })}
        </div>

        <div className={styles.mobileSwipeHint} aria-hidden="true">
          <MoveHorizontal size={14} />
          <span>Swipe cards to explore</span>
        </div>
      </motion.div>

      <motion.div layout className={styles.projectsGrid}>
        <AnimatePresence mode="popLayout">
          {filtered.map((proj, index) => {
            const Icon = proj.icon
            return (
              <motion.article
                key={proj.id}
                layout
                className={`${styles.projectCard} ${proj.featured ? styles.featuredCard : ''}`}
                style={{ '--proj-accent': proj.accent } as MotionStyle}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className={styles.cardTopGlow} />

                <div className={styles.cardHeader}>
                  <div className={styles.iconBox}>
                    <Icon size={24} />
                  </div>
                  <div className={styles.metaPills}>
                    <span className={styles.categoryPill}>{proj.categoryLabel}</span>
                    {proj.stars ? (
                      <span className={styles.starPill}>
                        <Star size={12} />
                        {proj.stars}
                      </span>
                    ) : null}
                  </div>
                </div>

                <h3 className={styles.projectName}>{proj.name}</h3>
                <p className={styles.projectTagline}>{proj.tagline}</p>
                <p className={styles.projectDescription}>{proj.description}</p>

                <ul className={styles.highlightsList}>
                  {proj.highlights.map((h) => (
                    <li key={h} className={styles.highlightItem}>
                      <Check size={15} className={styles.checkIcon} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className={styles.techRow}>
                  {proj.tech.map((t) => (
                    <span key={t} className={styles.techTag}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className={styles.cardFooter}>
                  <span className={styles.langLabel}>
                    <span className={styles.langDot} />
                    {proj.language}
                  </span>
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.repoBtn}
                    data-magnetic
                  >
                    <Github size={16} />
                    <span>View Repo</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </motion.article>
            )
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
