import {
  getPersonalInfo,
  getSkills,
  getContact,
  getSocial,
} from "@/lib/portfolio-config"

import ProductInsights from "@/components/sections/product-insights"

const personal = getPersonalInfo()
const skills = getSkills()
const contact = getContact()

const linkedin = getSocial().find((item) => item.name === "LinkedIn")

const stats = [
  {
    value: "5+",
    label: "Years in Product",
  },
  // {
  //   value: "End-to-End",
  //   label: "Product Lifecycle",
  // },
  {
    value: "Fintech",
    label: "Industry Expertise",
  },
]

export function Intro() {
  return (
    <header
      id="intro"
      className="flex items-center animate-fade-in py-16 md:py-24"
    >
      <div className="w-full space-y-12">
        <div className="grid md:grid-cols-5 gap-8 sm:gap-12 lg:gap-16">
          {/* Personal Introduction */}

          <div className="md:col-span-3 space-y-6 sm:space-y-8">
            <div className="space-y-3">
              <div className="text-xs text-muted-foreground font-mono tracking-widest">
                PRODUCT / STRATEGY / ANALYTICS
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light tracking-tight">
                {personal.firstName}
                <br />
                <span className="text-muted-foreground">
                  {personal.lastName}
                </span>
              </h1>

              <div className="text-lg font-light text-blue-600 dark:text-blue-400">
                {personal.title}
              </div>
            </div>

            {/* Professional Bio */}

            <div className="space-y-6 max-w-lg">
              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
                Bridging the gap between{" "}
                <span className="text-foreground">
                  data, business strategy,
                </span>{" "}
                and <span className="text-foreground">product innovation</span>{" "}
                to deliver meaningful customer experiences and measurable
                business outcomes.
              </p>

              {/* Availability */}

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full motion-safe:animate-pulse shadow-[0_0_12px_#4ade80]" />

                  {personal.availability}
                </div>

                <div>{personal.location}</div>
              </div>

              {/* Contact Buttons */}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {linkedin && (
                  <a
                    href={linkedin.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-3 text-sm font-medium text-background transition-all duration-300 hover:opacity-80 motion-safe:hover:-translate-y-0.5"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9h3ZM6.5 7.7A1.7 1.7 0 1 1 8.2 6a1.7 1.7 0 0 1-1.7 1.7ZM19 19h-3v-5.2c0-1.5-.6-2.2-1.6-2.2-1.1 0-1.9.8-1.9 2.2V19h-3V9h3v1.3a3.5 3.5 0 0 1 6.5 1.9Z" />
                    </svg>
                    LinkedIn
                    <span aria-hidden="true">↗</span>
                  </a>
                )}

                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-medium transition-all duration-300 hover:border-blue-500/50 hover:bg-blue-500/5 motion-safe:hover:-translate-y-0.5"
                >
                  <svg
                    width="17"
                    height="17"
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
                  Email Me
                </a>
              </div>
            </div>
          </div>

          {/* Professional Focus */}

          <div className="md:col-span-2 flex flex-col justify-center space-y-6 mt-4 md:mt-0">
            <div className="space-y-3">
              <div className="text-xs text-muted-foreground font-mono tracking-widest">
                CURRENTLY
              </div>

              <div className="space-y-2">
                <div className="text-foreground font-medium">
                  {personal.currentRole.title}
                </div>

                <div className="text-muted-foreground">
                  @ {personal.currentRole.company}
                </div>

                <div className="text-xs text-muted-foreground">
                  {personal.currentRole.startYear} — Present
                </div>
              </div>
            </div>

            {/* Core Expertise */}

            <div className="space-y-4">
              <div className="text-xs text-muted-foreground font-mono tracking-widest">
                CORE EXPERTISE
              </div>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="px-3 py-1.5 text-xs border border-border rounded-full transition-all duration-300 hover:border-blue-500/50 hover:bg-blue-500/5 hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Interactive Analytics */}

            <ProductInsights />
          </div>
        </div>

        {/* Career Highlights */}

        <div className="grid grid-cols-3 gap-4 border-t border-border pt-8">
          {stats.map((stat) => (
            <div key={stat.label} className="space-y-2">
              <div className="text-2xl sm:text-4xl font-light tracking-tight text-foreground">
                {stat.value}
              </div>

              <div className="text-[10px] sm:text-xs text-muted-foreground font-mono uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}
