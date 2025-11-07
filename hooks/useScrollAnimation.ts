'use client'

import { useEffect, useRef, useState } from 'react'

interface UseScrollAnimationOptions {
  threshold?: number
  rootMargin?: string
  triggerOnce?: boolean
}

export function useScrollAnimation(
  animationType: 'fade' | 'slideBottom' | 'slide' | 'slideLeft' | 'slideRight' | 'fadeTop' | 'fadeRight' | 'zoom' | 'rotate' | 'scale' = 'fade',
  options: UseScrollAnimationOptions = {}
) {
  const elementRef = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  const {
    threshold = 0.1,
    rootMargin = '0px',
    triggerOnce = true,
  } = options

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    // For hero elements (threshold 0), trigger immediately
    if (threshold === 0) {
      const timer = setTimeout(() => {
        setIsVisible(true)
      }, 100)
      return () => clearTimeout(timer)
    }

    // For scroll-triggered animations, use IntersectionObserver
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Trigger animation when element enters viewport
            setIsVisible(true)
            if (triggerOnce) {
              observer.unobserve(entry.target)
            }
          } else if (!triggerOnce) {
            setIsVisible(false)
          }
        })
      },
      {
        threshold: threshold || 0.05,
        rootMargin: rootMargin || '0px 0px 100px 0px', // Trigger 100px before element enters viewport
      }
    )

    observer.observe(element)

    return () => {
      if (element) {
        observer.unobserve(element)
      }
    }
  }, [threshold, rootMargin, triggerOnce])

  return {
    ref: elementRef,
    className: `et_animated ${animationType} ${isVisible ? 'animated' : ''}`,
  }
}

