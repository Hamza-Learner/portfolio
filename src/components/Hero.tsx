'use client'

import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles,
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  Instagram,
  Terminal,
  Cpu,
  Database,
  Layers,
  ShieldCheck,
  Camera,
} from 'lucide-react'
import NeuralMeshCanvas from '@/components/NeuralMeshCanvas'
import styles from './Hero.module.scss'

const FULL_NAME = 'Saiyad Amir Hamza'
const ROLES = [
  'AI Engineer & RAG Systems Architect',
  'Building Offline-First LLM Apps',
  'Creator of PyDuo & DEEN.AI',
  'MCA Scholar @ Presidency University',
]

const SHOWCASE_MODES = [
  {
    id: 'rag',
    label: '01 · RAG Engine',
    file: 'deen_rag_pipeline.py',
    badge: 'Vector Search',
    code: [
      'class IslamicScholarRAG:',
      '  def query(self, question: str):',
      '    vec = embed_model(question, dim=768)',
      '    hits = faiss_index.search(vec, min_score=0.86)',
      '    return nim_llm.cite(question, hits)',
    ],
    stats: [
      { value: '10k+', label: 'Indexed Segments' },
      { value: '768-dim', label: 'Vector Space' },
    ],
  },
  {
    id: 'pyduo',
    label: '02 · PyDuo',
    file: 'slythe_mentor.ts',
    badge: 'Gamified EdTech',
    code: [
      'const lesson = createPyDuoModule({',
      '  mentor: "Slythe 🐍",',
      '  track: ["Python", "ML", "Deep Learning"],',
      '  rewards: { xp: +50, streakBonus: true },',
      '})',
    ],
    stats: [
      { value: 'React 18', label: 'Vite + TS' },
      { value: 'Live IDE', label: 'In-Browser' },
    ],
  },
  {
    id: 'security',
    label: '03 · ScamShield',
    file: 'threat_inspector.ts',
    badge: 'AI Forensics',
    code: [
      'const report = await inspectOffer({',
      '  analyzer: "Gemini AI",',
      '  forensics: rdapDomainLookup(url),',
      '  output: "Scam Threat Index (0-100%)",',
      '})',
    ],
    stats: [
      { value: 'RDAP', label: 'Domain Forensics' },
      { value: '0–100%', label: 'Threat Index' },
    ],
  },
]

export default function Hero() {
  const [typedName, setTypedName] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [modeIndex, setModeIndex] = useState(0)
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      i++
      setTypedName(FULL_NAME.slice(0, i))
      if (i >= FULL_NAME.length) {
        clearInterval(interval)
      }
    }, 60)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length)
    }, 3200)
    return () => clearInterval(roleTimer)
  }, [])

  const activeMode = SHOWCASE_MODES[modeIndex]

  return (
    <section id="hero" className={styles.hero} role="banner">
      <NeuralMeshCanvas />

      <div className={styles.heroContainer}>
        {/* Left Column: Editorial Kinetic Typography */}
        <div className={styles.heroContent}>
          <motion.div
            className={styles.badge}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
          >
            <span className={styles.statusDot} />
            <span>MCA @ Presidency University · Bangalore · Open to AI/ML Roles</span>
          </motion.div>

          <div className={styles.introLine}>
            <span className={styles.greeting}>00 / INTRO — I AM</span>
          </div>

          <h1 className={styles.title} aria-label={`I am ${FULL_NAME}`}>
            <span className={styles.nameGradient}>{typedName}</span>
            <span className={styles.typingCursor} aria-hidden="true">|</span>
          </h1>

          {/* Animated Morphing Role Line */}
          <div className={styles.roleWrapper}>
            <Terminal size={18} className={styles.roleIcon} />
            <div className={styles.roleViewport}>
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIndex]}
                  className={styles.roleText}
                  initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -14, filter: 'blur(4px)' }}
                  transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <motion.p
            className={styles.subtitle}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            Engineering high-precision RAG pipelines, semantic vector search systems, and interactive AI platforms — built from scratch with athletic discipline.
          </motion.p>

          <motion.div
            className={styles.ctaGroup}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <a href="#projects" className={styles.primaryBtn} data-magnetic>
              <Sparkles size={18} />
              <span>Explore Projects</span>
              <ArrowRight size={18} className={styles.btnArrow} />
            </a>
            <a href="#contact" className={styles.secondaryBtn} data-magnetic>
              <span>Contact Me</span>
            </a>
          </motion.div>

          <motion.div
            className={styles.socialsBar}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            <a
              href="https://github.com/Hamza-Learner"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              data-magnetic
              aria-label="GitHub"
            >
              <Github size={17} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/amir-hamza-622a62275"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              data-magnetic
              aria-label="LinkedIn"
            >
              <Linkedin size={17} />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://instagram.com/_amir.hamza__"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              data-magnetic
              aria-label="Instagram"
            >
              <Instagram size={17} />
              <span>@_amir.hamza__</span>
            </a>
            <a
              href="mailto:amirhamza365214@gmail.com"
              className={styles.socialLink}
              data-magnetic
              aria-label="Email"
            >
              <Mail size={17} />
              <span>Email</span>
            </a>
          </motion.div>
        </div>

        {/* Right Column: Portrait Frame + Interactive Mode Switcher (AETHER-inspired) */}
        <motion.div
          className={styles.heroVisual}
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.2, 0, 0, 1] }}
        >
          <div className={`${styles.hologramCard} liquid-glass liquid-glass-2 liquid-glass-hover`}>
            <div className={styles.cardGlow} />

            {/* Top Profile / Portrait Strip */}
            <div className={styles.profileStrip}>
              <div className={styles.portraitFrame}>
                {!imgError ? (
                  <img
                    src="/hamza.jpg"
                    alt="Saiyad Amir Hamza"
                    className={styles.portraitImg}
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className={styles.portraitFallback} title="Place your photo at public/hamza.jpg">
                    <span className={styles.monogram}>SAH</span>
                    <Camera size={12} className={styles.camIcon} />
                  </div>
                )}
              </div>

              <div className={styles.profileInfo}>
                <div className={styles.profileName}>Saiyad Amir Hamza</div>
                <div className={styles.profileMeta}>Bangalore, IN · 12.97° N, 77.59° E</div>
              </div>

              <span className={styles.liveIndicator}>
                <span className={styles.liveDot} />
                LIVE
              </span>
            </div>

            {/* Interactive Mode Switcher Pills (inspired by finish switcher) */}
            <div className={styles.modeSwitcher} role="tablist" aria-label="Showcase mode">
              {SHOWCASE_MODES.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={modeIndex === idx}
                  className={`${styles.modeBtn} ${modeIndex === idx ? styles.modeActive : ''}`}
                  onClick={() => setModeIndex(idx)}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Animated Code + Spec Display */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMode.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <div className={styles.codeSnippetBox}>
                  <div className={styles.codeHeader}>
                    <span className={styles.macDots}>
                      <i />
                      <i />
                      <i />
                    </span>
                    <span>{activeMode.file}</span>
                    <span className={styles.codeBadge}>{activeMode.badge}</span>
                  </div>
                  <pre className={styles.codeBlock}>
                    <code>{activeMode.code.join('\n')}</code>
                  </pre>
                </div>

                <div className={styles.metricGrid}>
                  <div className={styles.metricCard}>
                    <Database size={18} className={styles.metricIcon} />
                    <div>
                      <div className={styles.metricValue}>{activeMode.stats[0].value}</div>
                      <div className={styles.metricLabel}>{activeMode.stats[0].label}</div>
                    </div>
                  </div>
                  <div className={styles.metricCard}>
                    <Layers size={18} className={styles.metricIcon} />
                    <div>
                      <div className={styles.metricValue}>{activeMode.stats[1].value}</div>
                      <div className={styles.metricLabel}>{activeMode.stats[1].label}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {imgError && (
              <div className={styles.photoHint}>
                Tip: Save your photo as <code>public/hamza.jpg</code> to display it here automatically.
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
