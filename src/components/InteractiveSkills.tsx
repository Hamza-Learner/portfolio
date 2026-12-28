'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Brain, Cpu, Database, Terminal, Globe, Layers, Sparkles } from 'lucide-react'
import styles from './InteractiveSkills.module.scss'

const skillCategories = [
  {
    code: '01',
    category: 'AI / ML & RAG',
    accent: '#06b6d4',
    icon: Brain,
    skills: [
      { name: 'RAG Pipeline Architecture', level: 90 },
      { name: 'Embeddings & Vector Search', level: 85 },
      { name: 'Semantic Chunking Strategies', level: 80 },
      { name: 'LLM Integration (LlamaIndex / NIM)', level: 75 },
      { name: 'Prompt Engineering', level: 78 },
      { name: 'Retrieval Evaluation & Benchmarking', level: 65 },
    ],
  },
  {
    code: '02',
    category: 'Systems & Data',
    accent: '#a855f7',
    icon: Database,
    skills: [
      { name: 'SQL (PostgreSQL, SQLite, PL/SQL)', level: 82 },
      { name: 'Vector Databases (FAISS, ChromaDB)', level: 78 },
      { name: 'Linux (Kali, Ubuntu)', level: 72 },
      { name: 'Git / GitHub Workflows', level: 82 },
      { name: 'Networking Fundamentals', level: 65 },
      { name: 'Docker & Containerization', level: 58 },
    ],
  },
  {
    code: '03',
    category: 'Core Engineering',
    accent: '#f59e0b',
    icon: Terminal,
    skills: [
      { name: 'Python (OOP, Logic, Scripting)', level: 86 },
      { name: 'TypeScript / JavaScript', level: 72 },
      { name: 'React / Next.js / Vite', level: 70 },
      { name: 'Data Structures & Algorithms', level: 72 },
      { name: 'SCSS / Modern CSS Architecture', level: 74 },
      { name: 'REST API Design', level: 62 },
    ],
  },
]

const learningNow = [
  { name: 'Probability & Statistics for ML', icon: Sparkles },
  { name: 'Linear Algebra & Matrix Calculus', icon: Layers },
  { name: 'Neural Network Architectures', icon: Brain },
  { name: 'Transformer Internals', icon: Cpu },
  { name: 'NVIDIA NeMo & Blueprints', icon: Globe },
  { name: 'CUDA / GPU Computing Basics', icon: Terminal },
]

function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    // Fallback for environments without IntersectionObserver (old WebViews)
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true)
            observer.disconnect()
          }
        })
      },
      { threshold, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}

function SkillBar({ level, accent, delay }: { level: number; accent: string; delay: number }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.35)

  return (
    <div className={styles.skillBarTrack} ref={ref}>
      <div
        className={`${styles.skillBarFill} ${inView ? styles.inView : ''}`}
        style={
          {
            backgroundColor: accent,
            '--skill-level': level / 100,
            '--skill-delay': `${delay}s`,
            '--skill-duration': '1.1s',
            animationDelay: `${delay}s`,
          } as React.CSSProperties
        }
      />
    </div>
  )
}

export default function InteractiveSkills() {
  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-heading">
      {/* AETHER-Style Editorial Header */}
      <div className={styles.editorialHeader}>
        <div className={styles.editorialMeta}>
          <span>04 / SPECIFICATIONS</span>
          <span>TOLERANCE: PRODUCTION-READY</span>
        </div>

        <h2 id="skills-heading" className={styles.editorialTitle}>
          <span className={styles.maskLine}>
            <motion.span
              className={styles.maskInner}
              initial={{ y: '100%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              TECHNICAL
            </motion.span>
          </span>
          <span className={styles.maskLine}>
            <motion.span
              className={`${styles.maskInner} ${styles.accentWord}`}
              initial={{ y: '100%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              SPECIFICATIONS.
            </motion.span>
          </span>
        </h2>

        <p className={styles.sectionSubtitle}>
          Self-taught, battle-tested in real AI &amp; full-stack builds, continuously benchmarked.
        </p>
      </div>

      {/* Hairline Specification Table Rows */}
      <div className={styles.specTable}>
        {skillCategories.map((cat, catIdx) => {
          const Icon = cat.icon
          return (
            <motion.div
              key={cat.category}
              className={styles.specRow}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: catIdx * 0.08 }}
            >
              <div className={styles.specCategoryCol}>
                <span className={styles.specCode} style={{ color: cat.accent }}>
                  {cat.code} /
                </span>
                <div className={styles.specCatTitleWrap}>
                  <Icon size={20} style={{ color: cat.accent }} />
                  <h3 className={styles.specCatTitle}>{cat.category}</h3>
                </div>
              </div>

              <div className={styles.specItemsCol}>
                {cat.skills.map((skill, sIdx) => (
                  <div key={skill.name} className={styles.specItem}>
                    <div className={styles.specItemTop}>
                      <span className={styles.skillName}>{skill.name}</span>
                      <span className={styles.skillLevel} style={{ color: cat.accent }}>
                        {skill.level}%
                      </span>
                    </div>
                    <SkillBar
                      level={skill.level}
                      accent={cat.accent}
                      delay={0.1 + sIdx * 0.04}
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          )
        })}

        {/* Currently Mastering Row */}
        <motion.div
          className={styles.specRow}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, delay: 0.2 }}
        >
          <div className={styles.specCategoryCol}>
            <span className={styles.specCode} style={{ color: '#22c55e' }}>
              04 /
            </span>
            <div className={styles.specCatTitleWrap}>
              <Sparkles size={20} style={{ color: '#22c55e' }} />
              <h3 className={styles.specCatTitle}>Currently Mastering</h3>
            </div>
          </div>

          <div className={styles.masteringGrid}>
            {learningNow.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.name} className={`${styles.masteringPill} liquid-glass m3-state-layer`}>
                  <Icon size={16} className={styles.masteringIcon} />
                  <span>{item.name}</span>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}