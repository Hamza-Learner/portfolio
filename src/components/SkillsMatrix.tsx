'use client'

import React from 'react'
import { Brain, Cpu, Database, Terminal, Globe, Layers, Sparkles, Check } from 'lucide-react'
import styles from './SkillsMatrix.module.scss'

const skillCategories = [
  {
    category: 'AI/ML & RAG',
    accent: '#06b6d4',
    icon: Brain,
    skills: [
      { name: 'RAG Pipeline Design', level: 90 },
      { name: 'Embeddings & Vector Search', level: 85 },
      { name: 'Semantic Chunking Strategies', level: 80 },
      { name: 'LLM Integration (LlamaIndex/LangChain)', level: 70 },
      { name: 'Prompt Engineering', level: 75 },
      { name: 'Model Evaluation & Benchmarking', level: 60 },
    ],
  },
  {
    category: 'Systems & Data',
    accent: '#a855f7',
    icon: Database,
    skills: [
      { name: 'SQL (PostgreSQL, PL/SQL)', level: 80 },
      { name: 'Vector Databases (FAISS, ChromaDB)', level: 75 },
      { name: 'Linux (Kali, Ubuntu)', level: 70 },
      { name: 'Networking Fundamentals', level: 65 },
      { name: 'Git / GitHub Workflows', level: 80 },
      { name: 'Docker Basics', level: 55 },
    ],
  },
  {
    category: 'Core Development',
    accent: '#f59e0b',
    icon: Terminal,
    skills: [
      { name: 'Python (Fundamentals, Logic, OOP)', level: 85 },
      { name: 'Data Structures & Algorithms', level: 70 },
      { name: 'TypeScript / JavaScript', level: 60 },
      { name: 'React / Next.js (Learning)', level: 65 },
      { name: 'SCSS / CSS Architecture', level: 70 },
      { name: 'API Design (REST)', level: 55 },
    ],
  },
]

const learningNow = [
  { name: 'Probability & Statistics for ML', icon: Sparkles },
  { name: 'Linear Algebra & Matrix Calculus', icon: Layers },
  { name: 'Neural Network Architectures', icon: Brain },
  { name: 'Transformer Internals', icon: Cpu },
  { name: 'NVIDIA NeMo & Blueprints', icon: Globe },
  { name: 'CUDA / GPU Programming Basics', icon: Terminal },
]

export default function SkillsMatrix() {
  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-heading">
      <div className={styles.header}>
        <h2 id="skills-heading" className={styles.sectionTitle}>Skill Matrix</h2>
        <p className={styles.sectionSubtitle}>
          Technical competencies — self-taught, battle-tested in projects, continuously evolving
        </p>
      </div>

      <div className={styles.grid}>
        {skillCategories.map((cat, catIndex) => (
          <div
            key={cat.category}
            className={styles.categoryCard}
          >
            <div
              className={styles.categoryHeader}
              style={{ '--cat-accent': cat.accent } as React.CSSProperties}
            >
              <div className={styles.categoryIconWrapper}>
                <cat.icon className={styles.categoryIcon} size={24} />
              </div>
              <h3 className={styles.categoryTitle}>{cat.category}</h3>
            </div>

            <div className={styles.skillsList}>
              {cat.skills.map((skill, skillIndex) => (
                <div
                  key={skill.name}
                  className={styles.skillItem}
                >
                  <div className={styles.skillInfo}>
                    <span className={styles.skillName}>{skill.name}</span>
                    <span className={styles.skillLevel}>{skill.level}%</span>
                  </div>
                  <div className={styles.skillBarWrapper}>
                    <div
                      className={styles.skillBar}
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Currently Learning Section */}
      <div className={styles.learningSection}>
        <div className={styles.learningHeader}>
          <Sparkles className={styles.learningIcon} />
          <h3 className={styles.learningTitle}>Currently Mastering</h3>
        </div>
        <div className={styles.learningGrid}>
          {learningNow.map((item, index) => (
            <div
              key={item.name}
              className={styles.learningCard}
            >
              <item.icon className={styles.learningCardIcon} size={20} />
              <span className={styles.learningCardText}>{item.name}</span>
              <Check className={styles.learningCheck} size={16} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}