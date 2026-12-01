"use client"

import { useState } from "react"

const metrics = [
  {
    name: "Adoption",
    value: "84%",
    description: "Measuring how customers engage with a product.",
    data: [24, 32, 28, 45, 52, 64, 72, 84],
  },
  {
    name: "Conversion",
    value: "68%",
    description: "Understanding and reducing customer friction.",
    data: [20, 28, 24, 38, 42, 51, 58, 68],
  },
  {
    name: "Retention",
    value: "92%",
    description: "Evaluating long-term customer value.",
    data: [48, 55, 52, 64, 71, 78, 86, 92],
  },
]

export default function ProductInsights() {
  const [active, setActive] = useState(0)
  const metric = metrics[active]

  const points = metric.data
    .map((value, index) => `${index * 40},${100 - value}`)
    .join(" ")

  return (
    <div className="mt-8 rounded-2xl border border-current/10 p-5">
      <div className="mb-5 flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-widest opacity-60">
          Product Insights
        </span>

        <span className="text-[10px] opacity-50">Illustrative data</span>
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {metrics.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={active === index}
            onClick={() => setActive(index)}
            className={`rounded-full border px-3 py-1 text-xs transition-all ${
              active === index
                ? "border-blue-500/50 bg-blue-500/10 text-blue-500"
                : "border-current/10 opacity-60 hover:opacity-100"
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="mb-4">
        <p className="text-4xl font-light tracking-tight">{metric.value}</p>

        <p className="mt-2 text-xs opacity-60">{metric.description}</p>
      </div>

      <svg
        viewBox="0 0 280 110"
        className="h-28 w-full"
        role="img"
        aria-label={`${metric.name} illustrative trend`}
      >
        <defs>
          <linearGradient id="product-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[20, 40, 60, 80, 100].map((y) => (
          <line
            key={y}
            x1="0"
            x2="280"
            y1={y}
            y2={y}
            stroke="currentColor"
            strokeOpacity="0.08"
            strokeDasharray="4 4"
          />
        ))}

        <polygon
          points={`0,110 ${points} 280,110`}
          fill="url(#product-gradient)"
        />

        <polyline
          points={points}
          fill="none"
          stroke="#60a5fa"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {metric.data.map((value, index) => (
          <circle
            key={index}
            cx={index * 40}
            cy={100 - value}
            r="2.5"
            fill="#60a5fa"
          />
        ))}
      </svg>

      <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-widest opacity-50">
        Insight → Strategy → Impact
      </p>
    </div>
  )
}
