"use client"

import { useEffect, useState } from "react"
import { Navigation } from "@/components/sections/navigation"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"

export function ScrollTrackerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [activeSection, setActiveSection] = useState("intro")

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>(
        "#intro, #work, #how-i-work, #connect"
      )
    )

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("opacity-0")
            entry.target.classList.add("animate-fade-in-up")
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.05,
        rootMargin: "0px 0px -5% 0px",
      }
    )

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    sections.forEach((section) => {
      if (section.id !== "intro" && !reduceMotion) {
        const rect = section.getBoundingClientRect()

        const inView = rect.top < window.innerHeight && rect.bottom > 0

        if (!inView) {
          section.classList.add("opacity-0")
          observer.observe(section)
        }
      }
    })

    // Track the active section based on scroll position

    const handleScroll = () => {
      const scrollPosition = window.innerHeight * 0.4

      let currentSection = "intro"

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect()

        if (rect.top <= scrollPosition) {
          currentSection = section.id
        }
      })

      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 10

      if (atBottom) {
        currentSection = "connect"
      }

      setActiveSection(currentSection)
    }

    handleScroll()

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    })

    window.addEventListener("resize", handleScroll)

    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("resize", handleScroll)

      sections.forEach((section) => {
        section.classList.remove("opacity-0")
      })
    }
  }, [])

  return (
    <div id="top" className="min-h-screen text-foreground relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-background focus:text-foreground focus:rounded-md focus:ring-2 focus:ring-ring"
      >
        Skip to content
      </a>

      <AnimatedThemeToggler className="fixed top-4 right-4 z-50" />

      <Navigation activeSection={activeSection} />

      <main
        id="main-content"
        className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 pb-16 lg:pb-0"
      >
        {children}
      </main>

      <div className="fixed bottom-0 left-0 right-0 h-10 bg-linear-to-t from-background to-transparent pointer-events-none" />
    </div>
  )
}
