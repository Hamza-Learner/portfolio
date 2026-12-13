'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Brain, Dumbbell, GraduationCap, Cpu, MoveHorizontal } from 'lucide-react'
import styles from './BentoGrid.module.scss'

const cards = [
  {
    icon: Brain,
    title: 'Deep Focus Engine',
    description: 'Can sustain 10+ hours of uninterrupted deep work on engaging problems — math equations, RAG pipelines, ML architectures.',
    highlight: '10h Focus Capacity',
    accent: '#06b6d4',
  },
  {
    icon: Dumbbell,
    title: 'Athletic Discipline',
    description: 'National-level softball player, district-level cricket, daily gym (7-9 PM). Physical discipline translates to mental consistency.',
    highlight: 'National Softball',
    accent: '#a855f7',
  },
  {
    icon: Cpu,
    title: 'NVIDIA & AI Vision',
    description: 'Obsessed with NVIDIA ecosystem — GPUs, NeMo, Blueprints, open-source AI. Building towards AI Engineer role at NVIDIA or similar.',
    highlight: 'Dream: NVIDIA',
    accent: '#76b900',
  },
  {
    icon: GraduationCap,
    title: 'Academic Journey',
    description: 'MCA at Presidency University, Bangalore (ongoing). BCA from Saurashtra University, Rajkot (2023-2026). Self-taught in AI/ML, Python, SQL, RAG.',
    highlight: 'MCA + BCA',
    accent: '#f59e0b',
  },
]

export default function BentoGrid() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-heading">
      <motion.h2
        id="about-heading"
        className={styles.sectionTitle}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.2, 0, 0, 1] }}
      >
        About Me
      </motion.h2>
      
      <motion.p
        className={styles.sectionSubtitle}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.2, 0, 0, 1], delay: 0.1 }}
      >
        The intersection of code, discipline, and curiosity.
      </motion.p>

      <div className={styles.mobileSwipeHint} aria-hidden="true">
        <MoveHorizontal size={14} />
        <span>Swipe cards</span>
      </div>

      <div className={styles.grid}>
        {cards.map((card, index) => (
          <motion.article
            key={card.title}
            className={styles.card}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, ease: [0.2, 0, 0, 1], delay: 0.2 + index * 0.1 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className={styles.cardInner} style={{ '--accent-color': card.accent } as React.CSSProperties}>
              <div className={styles.cardIconWrapper}>
                <card.icon className={styles.cardIcon} size={28} style={{ color: card.accent }} />
              </div>
              
              <h3 className={styles.cardTitle}>{card.title}</h3>
              
              <p className={styles.cardDescription}>{card.description}</p>
              
              <div className={styles.cardHighlight}>
                <span className={styles.highlightTag} style={{ backgroundColor: card.accent }}>
                  {card.highlight}
                </span>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
