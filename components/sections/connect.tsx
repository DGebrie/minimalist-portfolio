"use client"

import { getContact, getSocial } from "@/lib/portfolio-config"
import { useWebHaptics } from "web-haptics/react"

export function Connect() {
  const contact = getContact()
  const linkedin = getSocial().find((item) => item.name === "LinkedIn")
  const haptic = useWebHaptics()

  return (
    <section id="connect" className="py-20 sm:py-32">
      <div className="space-y-10 sm:space-y-12">
        {/* Section Heading */}

        <div className="space-y-4">
          <div className="text-xs font-mono tracking-widest text-blue-600 dark:text-blue-400">
            CONNECT / COLLABORATE
          </div>

          <h2 className="text-4xl sm:text-5xl font-light tracking-tight">
            Let&apos;s Connect.
          </h2>

          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-xl">
            Open to new opportunities and meaningful conversations around
            product strategy, analytics, and digital innovation.
          </p>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-green-400 motion-safe:animate-pulse shadow-[0_0_10px_#4ade80]" />
            Available for new opportunities
          </div>
        </div>

        {/* Contact Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {/* Email Card */}

          <a
            href={`mailto:${contact.email}`}
            onClick={() => haptic.trigger("medium")}
            className="group rounded-2xl border border-border/60 p-6 sm:p-8 transition-all duration-300 hover:border-blue-500/50 hover:bg-blue-500/5 motion-safe:hover:-translate-y-1"
          >
            <div className="flex items-center justify-between mb-8">
              <div className="rounded-xl border border-border p-3 text-foreground group-hover:text-blue-500 transition-colors">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </div>

              <span className="text-xl text-muted-foreground group-hover:text-blue-500 transition-all motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1">
                ↗
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-light">Email</h3>

              <p className="text-sm text-muted-foreground break-all">
                {contact.email}
              </p>

              <p className="pt-3 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Start a conversation
              </p>
            </div>
          </a>

          {/* LinkedIn Card */}

          {linkedin && (
            <a
              href={linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => haptic.trigger("light")}
              className="group rounded-2xl border border-border/60 p-6 sm:p-8 transition-all duration-300 hover:border-blue-500/50 hover:bg-blue-500/5 motion-safe:hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="rounded-xl border border-border p-3 text-foreground group-hover:text-blue-500 transition-colors">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9h3ZM6.5 7.7A1.7 1.7 0 1 1 8.2 6a1.7 1.7 0 0 1-1.7 1.7ZM19 19h-3v-5.2c0-1.5-.6-2.2-1.6-2.2-1.1 0-1.9.8-1.9 2.2V19h-3V9h3v1.3a3.5 3.5 0 0 1 6.5 1.9Z" />
                  </svg>
                </div>

                <span className="text-xl text-muted-foreground group-hover:text-blue-500 transition-all motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1">
                  ↗
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-light">LinkedIn</h3>

                <p className="text-sm text-muted-foreground">
                  {linkedin.handle}
                </p>

                <p className="pt-3 text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Professional network
                </p>
              </div>
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
