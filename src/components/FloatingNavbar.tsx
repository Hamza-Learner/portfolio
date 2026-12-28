'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import {
  Menu,
  X,
  Github,
  Mail,
  Sparkles,
  Home,
  User,
  Workflow,
  FolderGit2,
  Send,
  Sun,
  Moon,
} from 'lucide-react'
import styles from './FloatingNavbar.module.scss'

const navLinks = [
  { href: '#hero', label: 'Home', shortLabel: 'Home', icon: Home },
  { href: '#about', label: 'About', shortLabel: 'About', icon: User },
  { href: '#rag-pipeline', label: 'RAG Pipeline', shortLabel: 'RAG', icon: Workflow },
  { href: '#skills', label: 'Skills', shortLabel: 'Skills', icon: Sparkles },
  { href: '#projects', label: 'Projects', shortLabel: 'Projects', icon: FolderGit2 },
  { href: '#contact', label: 'Contact', shortLabel: 'Contact', icon: Send },
]

const mobileDockLinks = [
  { href: '#hero', label: 'Home', icon: Home },
  { href: '#rag-pipeline', label: 'RAG', icon: Workflow },
  { href: '#projects', label: 'Projects', icon: FolderGit2 },
  { href: '#contact', label: 'Contact', icon: Send },
]

export default function FloatingNavbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [theme, setTheme] = useState<'dark' | 'light'>('light')

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme') as 'dark' | 'light' | null
    const initial = saved || 'light'
    setTheme(initial)
    document.documentElement.setAttribute('data-theme', initial)
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme') as 'dark' | 'light' | null
    const initial = saved || 'dark'
    setTheme(initial)
    document.documentElement.setAttribute('data-theme', initial)
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    localStorage.setItem('portfolio-theme', next)
    document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute('content', next === 'light' ? '#f5f3ee' : '#030712')
    setTheme(next)
    document.documentElement.setAttribute('data-theme', next)
    localStorage.setItem('portfolio-theme', next)
  }
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  })

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40)

      const sections = ['hero', 'about', 'rag-pipeline', 'skills', 'projects', 'contact']
      for (let i = sections.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections[i])
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= window.innerHeight * 0.42) {
            setActiveSection(sections[i])
            break
          }
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '')
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveSection(id)
      setIsOpen(false)
    }
  }

  return (
    <>
      <AmbientCursor />

      {/* Top Floating Pill Navbar */}
      <header className={`${styles.navbar} ${isScrolled ? styles.visible : ''}`}>
        <motion.div
          className={`${styles.navInner} liquid-glass liquid-glass-2 liquid-glass-hover`}
          initial={{ opacity: 0, y: -24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        >
          {/* Brand */}
          <a
            href="#hero"
            className={styles.brand}
            onClick={(e) => {
              e.preventDefault()
              scrollToSection('#hero')
            }}
          >
            <span className={styles.brandText}>
              Hamza<span style={{ color: 'var(--primary)' }}>.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className={styles.desktopNav} aria-label="Primary Navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '')
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToSection(link.href)
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className={styles.activePillBg}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className={styles.navLabel}>{link.label}</span>
                </a>
              )
            })}
          </nav>

          {/* Actions */}
          <div className={styles.navActions}>
            <button
              type="button"
              onClick={toggleTheme}
              className={styles.themeBtn}
              aria-label={`Switch to ${theme === 'dark' ? 'white' : 'dark'} theme`}
              title={theme === 'dark' ? 'Switch to White Theme' : 'Switch to Dark Theme'}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a
              href="https://github.com/Hamza-Learner"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.actionBtn}
              aria-label="GitHub Profile"
            >
              <Github size={18} />
            </a>
            <button
              type="button"
              className={styles.menuBtn}
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          {/* Scroll Progress Bar INSIDE the rounded pill */}
          <motion.div
            className={styles.progressBar}
            style={{ scaleX }}
            aria-hidden="true"
          />
        </motion.div>

        {/* Mobile Dropdown Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className={styles.mobileMenu}
              initial={{ opacity: 0, y: -12, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 350, damping: 30 }}
            >
              <div className={styles.mobileLinksGrid}>
                {navLinks.map((link, i) => {
                  const Icon = link.icon
                  const isActive = activeSection === link.href.replace('#', '')
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      className={`${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToSection(link.href)
                      }}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <Icon size={18} className={styles.mobileLinkIcon} />
                      <span>{link.label}</span>
                    </motion.a>
                  )
                })}
              </div>
              <div className={styles.mobileActions}>
                <a
                  href="https://github.com/Hamza-Learner"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.mobileAction}
                >
                  <Github size={18} />
                  <span>GitHub</span>
                </a>
                <a href="mailto:amirhamza365214@gmail.com" className={styles.mobileAction}>
                  <Mail size={18} />
                  <span>Email</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* AETHER-style Right-Side Vertical Chapter Rail (Desktop) */}
      <aside className={styles.chapterRail} aria-label="Section progress">
        {navLinks.map((link, idx) => {
          const id = link.href.replace('#', '')
          const isActive = activeSection === id
          return (
            <button
              key={link.href}
              type="button"
              className={`${styles.chapterItem} ${isActive ? styles.chapterActive : ''}`}
              onClick={() => scrollToSection(link.href)}
            >
              <span className={styles.chapterLabel}>
                0{idx + 1} · {link.shortLabel.toUpperCase()}
              </span>
              <span className={styles.chapterTick} />
            </button>
          )
        })}
      </aside>

      {/* Mobile Bottom Thumb-Friendly Floating Dock */}
      <nav className={styles.mobileBottomDock} aria-label="Mobile Quick Navigation">
        {mobileDockLinks.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.href.replace('#', '')
          return (
            <button
              key={item.href}
              type="button"
              className={`${styles.dockItem} ${isActive ? styles.dockItemActive : ''}`}
              onClick={() => scrollToSection(item.href)}
            >
              {isActive && (
                <motion.span
                  layoutId="mobileDockActive"
                  className={styles.dockActiveBg}
                  transition={{ type: 'spring', stiffness: 400, damping: 28 }}
                />
              )}
              <Icon size={18} className={styles.dockIcon} />
              <span className={styles.dockLabel}>{item.label}</span>
            </button>
          )
        })}
      </nav>
    </>
  )
}

/* Lightweight Zero-Latency Ambient Cursor Ring */
function AmbientCursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined' || window.matchMedia('(pointer: coarse)').matches) {
      return
    }

    const ring = ringRef.current
    if (!ring) return

    let visible = false
    const handleMouseMove = (e: MouseEvent) => {
      if (!visible) {
        visible = true
        setIsVisible(true)
      }
      ring.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`
    }

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      if (target?.closest('[data-magnetic], a, button')) {
        setIsHovering(true)
      } else {
        setIsHovering(false)
      }
    }

    const handleLeave = () => {
      visible = false
      setIsVisible(false)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseover', handleMouseOver, { passive: true })
    document.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <div
      ref={ringRef}
      className={`${styles.cursor} ${isVisible ? styles.visible : ''} ${
        isHovering ? styles.hovering : ''
      }`}
      aria-hidden="true"
    />
  )
}
