const principles = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand customer needs, business objectives, and the data behind the problem.",
  },
  {
    number: "02",
    title: "Prioritize",
    description:
      "Evaluate opportunities based on customer value, business impact, and feasibility.",
  },
  {
    number: "03",
    title: "Deliver",
    description:
      "Translate strategy into actionable requirements and collaborate across teams.",
  },
  {
    number: "04",
    title: "Measure",
    description:
      "Evaluate outcomes, identify opportunities, and continuously improve the product.",
  },
]

export default function HowIWork() {
  return (
    <section id="how-i-work" className="py-10 sm:py-16">
      <div className="mb-8">
        <p className="mb-3 font-mono text-xs uppercase tracking-widest opacity-50">
          Product Mindset
        </p>

        <h2 className="text-3xl font-light tracking-tight">How I Work</h2>

        <p className="mt-3 text-sm opacity-60">
          From understanding the problem to measuring the outcome.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {principles.map((item) => (
          <div
            key={item.number}
            className="group rounded-xl border border-current/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-blue-500/5"
          >
            <span className="font-mono text-xs text-blue-500">
              {item.number}
            </span>

            <h3 className="mt-4 text-xl font-medium">{item.title}</h3>

            <p className="mt-3 text-sm leading-relaxed opacity-60">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
