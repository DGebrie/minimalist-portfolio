import { getExperience } from "@/lib/portfolio-config"

const productAreas = [
  "Product Ownership",
  "Digital Banking",
  "Data-Driven Strategy",
  "Customer Experience",
  "Cross-Functional Collaboration",
]

const responsibilities = [
  {
    number: "01",
    title: "Product Strategy",
    description:
      "Aligning business objectives, customer needs, and product priorities.",
  },
  {
    number: "02",
    title: "Analytics & Insights",
    description:
      "Leveraging data and customer feedback to inform product decisions.",
  },
  {
    number: "03",
    title: "Product Execution",
    description:
      "Collaborating across teams to deliver and continuously improve digital products.",
  },
]

export function Work() {
  const experience = getExperience()

  return (
    <section id="work" className="flex flex-col justify-center py-10 sm:py-16">
      <div className="space-y-10 sm:space-y-12">
        {/* Section Heading */}

        <div className="space-y-3">
          <div className="text-xs font-mono tracking-widest text-blue-600 dark:text-blue-400">
            CAREER / EXPERIENCE
          </div>

          <h2 className="text-3xl sm:text-4xl font-light tracking-tight">
            Professional Experience
          </h2>

          <p className="text-sm text-muted-foreground max-w-xl leading-relaxed">
            Combining financial services expertise with a data-driven approach
            to digital product development.
          </p>
        </div>

        {/* Professional Experience */}

        <div className="space-y-6">
          {experience.map((job) => (
            <div
              key={`${job.company}-${job.year}`}
              className="group relative rounded-2xl border border-border/60 p-6 sm:p-8 transition-all duration-300 hover:border-blue-500/40 hover:bg-blue-500/[0.02]"
            >
              <div className="absolute left-0 top-8 bottom-8 w-[2px] rounded-full bg-blue-500/60" />

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="space-y-2">
                  <div className="text-xs font-mono uppercase tracking-widest text-blue-600 dark:text-blue-400">
                    {job.company}
                  </div>

                  <h3 className="text-xl sm:text-2xl font-light tracking-tight">
                    {job.role}
                  </h3>
                </div>

                <div className="text-xs font-mono text-muted-foreground rounded-full border border-border px-3 py-1 w-fit">
                  {job.year}
                </div>
              </div>

              <p className="mt-6 max-w-2xl text-sm sm:text-base leading-relaxed text-muted-foreground">
                {job.description}
              </p>

              {job.role === "Senior Product Analyst" && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {productAreas.map((area) => (
                    <span
                      key={area}
                      className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
