'use client'
// src/hooks/useScrollProgress.ts
// Returns scroll Y position and a boolean for "scrolled past threshold"

import { useState, useEffect } from 'react'

interface UseScrollProgressReturn {
  scrollY: number
  isScrolled: boolean
}

export function useScrollProgress(threshold = 80): UseScrollProgressReturn {
  const [scrollY, setScrollY] = useState(0)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrollY(y)
      setIsScrolled(y > threshold)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Run on mount

    return () => window.removeEventListener('scroll', handleScroll)
  }, [threshold])

  return { scrollY, isScrolled }
}
