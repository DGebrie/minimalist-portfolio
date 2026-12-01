"use client"

import type { MouseEvent } from "react"
import { useWebHaptics } from "web-haptics/react"

const sections = [
  {
    id: "intro",
    label: "Introduction",
    shortLabel: "Home",
  },
  {
    id: "work",
    label: "Professional Experience",
    shortLabel: "Experience",
  },
  {
    id: "how-i-work",
    label: "How I Work",
    shortLabel: "Approach",
  },
  {
    id: "connect",
    label: "Let's Connect",
    shortLabel: "Contact",
  },
]

function scrollToSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
  const target = document.getElementById(id)

  if (!target) return

  event.preventDefault()

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches

  target.scrollIntoView({
    behavior: reduceMotion ? "auto" : "smooth",
    block: "start",
  })

  history.pushState(null, "", `#${id}`)
}

interface NavigationProps {
  activeSection: string
}

export function Navigation({ activeSection }: NavigationProps) {
  const haptic = useWebHaptics()

  return (
    <>
      {/* Desktop Navigation */}

      <nav
        aria-label="Desktop navigation"
        className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden lg:block"
      >
        <div className="flex flex-col gap-4">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(event) => {
                haptic.trigger("selection")
                scrollToSection(event, section.id)
              }}
              aria-label={section.label}
              aria-current={
                activeSection === section.id ? "location" : undefined
              }
              className="group relative flex items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <span
                className={`w-1.5 rounded-full transition-all duration-300 ${
                  activeSection === section.id
                    ? "h-9 bg-blue-500 shadow-[0_0_10px_#3b82f680]"
                    : "h-6 bg-muted-foreground/30 group-hover:bg-muted-foreground/70"
                }`}
              />

              {/* Hover Label */}

              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-5 whitespace-nowrap rounded-md border border-border bg-background/95 px-3 py-2 text-xs text-foreground opacity-0 backdrop-blur-md transition-all duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {section.label}
              </span>
            </a>
          ))}
        </div>
      </nav>

      {/* Mobile and Tablet Navigation */}

      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 lg:hidden max-w-[calc(100%-1rem)]"
      >
        <div className="flex items-center gap-1 rounded-full border border-border bg-background/90 px-2 py-2 shadow-lg backdrop-blur-md">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(event) => {
                haptic.trigger("selection")
                scrollToSection(event, section.id)
              }}
              aria-label={section.label}
              aria-current={
                activeSection === section.id ? "location" : undefined
              }
              className={`whitespace-nowrap rounded-full px-2.5 sm:px-4 py-2 text-[10px] sm:text-xs font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                activeSection === section.id
                  ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {section.shortLabel}
            </a>
          ))}
        </div>
      </nav>
    </>
  )
}
