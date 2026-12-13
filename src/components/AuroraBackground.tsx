'use client'

import React, { useEffect, useRef } from 'react'

export default function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const handleResize = () => {
      if (!canvas) return
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    // Aurora gradient blobs
    const blobs = [
      { x: width * 0.1, y: height * 0.2, r: Math.min(width, height) * 0.4, color: 'rgba(6, 182, 212, 0.08)', speedX: 0.15, speedY: 0.1, angle: 0 },
      { x: width * 0.9, y: height * 0.3, r: Math.min(width, height) * 0.35, color: 'rgba(168, 85, 247, 0.06)', speedX: -0.12, speedY: 0.18, angle: Math.PI },
      { x: width * 0.5, y: height * 0.8, r: Math.min(width, height) * 0.3, color: 'rgba(245, 158, 11, 0.05)', speedX: 0.08, speedY: -0.12, angle: Math.PI / 2 },
    ]

    let scrollY = 0
    const handleScroll = () => {
      scrollY = window.scrollY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      blobs.forEach((blob) => {
        // Slow orbital movement
        blob.angle += 0.0003
        blob.x += Math.cos(blob.angle) * blob.speedX
        blob.y += Math.sin(blob.angle) * blob.speedY

        // Subtle parallax with scroll
        const parallaxY = scrollY * 0.03

        const gradient = ctx.createRadialGradient(
          blob.x, blob.y + parallaxY, 0,
          blob.x, blob.y + parallaxY, blob.r
        )
        gradient.addColorStop(0, blob.color)
        gradient.addColorStop(0.5, blob.color.replace('0.08', '0.03').replace('0.06', '0.02').replace('0.05', '0.015'))
        gradient.addColorStop(1, 'transparent')

        ctx.beginPath()
        ctx.fillStyle = gradient
        ctx.ellipse(
          blob.x, blob.y + parallaxY,
          blob.r, blob.r * 0.7,
          Math.sin(blob.angle) * 0.3,
          0, Math.PI * 2
        )
        ctx.fill()
      })

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        pointerEvents: 'none',
      }}
    />
  )
}
