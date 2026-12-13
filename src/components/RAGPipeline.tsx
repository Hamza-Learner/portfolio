'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence, type MotionStyle } from 'framer-motion'
import {
  Database,
  FileText,
  Brain,
  Search,
  Sparkles,
  ArrowRight,
  ArrowDown,
  Terminal,
} from 'lucide-react'
import styles from './RAGPipeline.module.scss'

const pipelineSteps = [
  {
    id: 'sql',
    stepNum: '01',
    title: 'SQL Corpus',
    shortDesc: '10k+ Segments',
    icon: Database,
    accent: '#06b6d4',
    description:
      'Structured Islamic scholarship corpus (10k+ verified text segments) stored in PostgreSQL/SQLite with source, chapter, and topic metadata.',
    tech: ['PostgreSQL', 'SQLite', 'Metadata Tags', 'Structured Schema'],
    code: `SELECT id, source, chapter, content\nFROM scholar_corpus\nWHERE verified = 1\nORDER BY id ASC;`,
  },
  {
    id: 'chunking',
    stepNum: '02',
    title: 'Semantic Chunking',
    shortDesc: 'Context Overlap',
    icon: FileText,
    accent: '#38bdf8',
    description:
      'Language-aware recursive splitting (Urdu, Roman Urdu, English) with 15% semantic overlap so rulings and proofs never lose context.',
    tech: ['Recursive Splitter', 'Lang Detect', '15% Overlap', 'Citation Anchor'],
    code: `chunks = semantic_split(\n  text=fatwa.content,\n  chunk_size=512,\n  overlap=76,\n  preserve_citation=True\n)`,
  },
  {
    id: 'embeddings',
    stepNum: '03',
    title: '768-d Embeddings',
    shortDesc: 'Semantic Vectors',
    icon: Brain,
    accent: '#a855f7',
    description:
      'Converts multilingual queries and chunks into dense 768-dimensional vectors using sentence transformers for deep semantic understanding.',
    tech: ['Sentence Transformers', '768-dim Vectors', 'L2 Normalized'],
    code: `vector = embed_model.encode(\n  query_or_chunk,\n  dimensions=768,\n  normalize_embeddings=True\n)`,
  },
  {
    id: 'vector-db',
    stepNum: '04',
    title: 'Vector Index',
    shortDesc: 'FAISS / Vector DB',
    icon: Search,
    accent: '#ec4899',
    description:
      'High-speed cosine similarity retrieval: Tier-1 exact matches (score ≥ 0.86, top-25) and Tier-2 related scholarly context.',
    tech: ['FAISS', 'Vector Search', 'Cosine Similarity', 'Two-Tier Retrieval'],
    code: `hits = vector_index.search(\n  query_vec=vector,\n  tier1_threshold=0.86,\n  top_k=25\n)`,
  },
  {
    id: 'llm',
    stepNum: '05',
    title: 'Grounded LLM',
    shortDesc: 'Cited Answers',
    icon: Sparkles,
    accent: '#22c55e',
    description:
      'NVIDIA NIM / local LLM synthesizes a clear answer strictly grounded in retrieved passages — attaching exact source and reference citations.',
    tech: ['NVIDIA NIM', 'RAG Grounding', 'Zero Hallucination', 'Source Citations'],
    code: `response = nim_llm.generate(\n  question=user_query,\n  context=hits,\n  require_citations=True\n)`,
  },
]

export default function RAGPipeline() {
  const [activeId, setActiveId] = useState<string>('sql')
  const activeStep = pipelineSteps.find((s) => s.id === activeId) || pipelineSteps[0]

  return (
    <section id="rag-pipeline" className={styles.section} aria-labelledby="rag-heading">
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.2, 0, 0, 1] }}
      >
        <span className={styles.eyebrow}>System Architecture</span>
        <h2 id="rag-heading" className={styles.sectionTitle}>
          RAG Pipeline Architecture
        </h2>
        <p className={styles.sectionSubtitle}>
          Interactive data flow powering the offline Islamic Scholar AI — tap any stage to inspect
        </p>
      </motion.div>

      {/* Responsive 5-Stage Pipeline Track */}
      <div className={styles.pipelineTrack}>
        {pipelineSteps.map((step, idx) => {
          const Icon = step.icon
          const isActive = step.id === activeId
          return (
            <React.Fragment key={step.id}>
              <motion.button
                type="button"
                className={`${styles.stageNode} ${isActive ? styles.stageActive : ''}`}
                onClick={() => setActiveId(step.id)}
                style={{ '--stage-accent': step.accent } as MotionStyle}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
              >
                <div className={styles.stageTop}>
                  <span className={styles.stageNum}>{step.stepNum}</span>
                  {isActive && <span className={styles.activeDot} />}
                </div>
                <div className={styles.iconCircle}>
                  <Icon size={24} />
                </div>
                <h3 className={styles.stageTitle}>{step.title}</h3>
                <span className={styles.stageShort}>{step.shortDesc}</span>
              </motion.button>

              {idx < pipelineSteps.length - 1 && (
                <div className={styles.connector} aria-hidden="true">
                  <span className={styles.connectorBeam} />
                  <ArrowRight size={16} className={styles.connectorArrowDesktop} />
                  <ArrowDown size={16} className={styles.connectorArrowMobile} />
                </div>
              )}
            </React.Fragment>
          )
        })}
      </div>

      {/* Interactive Stage Inspector */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep.id}
          className={styles.inspector}
          style={{ '--stage-accent': activeStep.accent } as MotionStyle}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3, ease: [0.2, 0, 0, 1] }}
        >
          <div className={styles.inspectorLeft}>
            <div className={styles.inspectorBadge}>
              <span>Stage {activeStep.stepNum}</span>
              <span>·</span>
              <span>{activeStep.shortDesc}</span>
            </div>
            <h3 className={styles.inspectorTitle}>{activeStep.title}</h3>
            <p className={styles.inspectorDesc}>{activeStep.description}</p>

            <div className={styles.techTags}>
              {activeStep.tech.map((t) => (
                <span key={t} className={styles.techTag}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className={styles.inspectorCodeBox}>
            <div className={styles.codeHeader}>
              <Terminal size={14} />
              <span>stage_{activeStep.stepNum}_{activeStep.id}.py</span>
            </div>
            <pre className={styles.codePre}>
              <code>{activeStep.code}</code>
            </pre>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
