"use client"

import { useRef, useState } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Lightbulb, TrendingUp, ChevronDown } from "lucide-react"

const projects = [
  {
    title: "Medical Insurance Platform",
    subtitle: "SaaS Product · Dubai Market",
    category: "SaaS · Insurance · AI",
    emoji: "🏥",
    accentColor: "text-indigo-600",
    borderHover: "hover:border-indigo-200",
    tagBg: "bg-indigo-50 border-indigo-100 text-indigo-600",
    metrics: ["Dubai Market", "Compliance-First", "AI-Assisted"],
    problem:
      "Private organizations and families in Dubai needed a compliant, digital-first way to create and manage insurance policies — navigating strict UAE regulatory requirements with no flexible SaaS solution available.",
    solution:
      "Defined end-to-end product requirements and compliance rules for the Dubai insurance market. Drove AI-generated UI aligned to exact business workflows. Established PR validation and Vercel deployment monitoring for continuous delivery.",
    impact: [
      "Delivered a fully compliant insurance SaaS platform for Dubai's private sector",
      "Accelerated UI delivery by leveraging AI-generated components aligned to stakeholder specifications",
      "Maintained zero deployment regressions through structured PR validation and deployment gates",
    ],
    tags: ["Product Strategy", "Compliance", "AI UI", "Vercel"],
  },
  {
    title: "Avkash — Leave Management SaaS",
    subtitle: "0 → 1 Product Build · Internal SaaS",
    category: "SaaS · HR Tech · B2B",
    emoji: "📅",
    accentColor: "text-violet-600",
    borderHover: "hover:border-violet-200",
    tagBg: "bg-violet-50 border-violet-100 text-violet-600",
    metrics: ["45+ Users", "3 Teams Onboarded", "0 → 1 Build"],
    problem:
      "Growing organizations lacked a centralized leave management system — relying on spreadsheets and manual approvals that caused errors, delays, and HR overhead.",
    solution:
      "Owned the entire product lifecycle from zero: market research, competitive analysis, CEO collaboration on roadmap, GitHub Boards management, sprint backlog, and post-launch feedback loops.",
    impact: [
      "Took product from concept to live release with zero prior infrastructure",
      "Onboarded 3 teams (45+ users) within weeks of launch",
      "Built a continuous feedback program driving sprint-over-sprint product improvement",
    ],
    tags: ["0→1", "Market Research", "CEO Collaboration", "GitHub"],
  },
  {
    title: "Godspeed VS Code Extension",
    subtitle: "Developer Tooling · Productivity",
    category: "Dev Tools · TypeScript",
    emoji: "⚡",
    accentColor: "text-blue-600",
    borderHover: "hover:border-blue-200",
    tagBg: "bg-blue-50 border-blue-100 text-blue-600",
    metrics: ["70% Speed Increase", "50% Error Reduction"],
    problem:
      "Developers onboarding onto Godspeed faced steep learning curves, slow iteration cycles, and frequent YAML configuration errors blocking productivity.",
    solution:
      "Built a VS Code extension providing IntelliSense, syntax validation, and code snippets for the Godspeed framework. Shipped alongside comprehensive documentation.",
    impact: [
      "Increased developer coding speed by 70% through autocomplete and snippets",
      "Reduced YAML configuration errors by 50% via real-time syntax validation",
      "Documentation measurably reduced engineer onboarding time",
    ],
    tags: ["VS Code", "TypeScript", "Dev Tools", "Docs"],
  },
  {
    title: "Driver Service Platform",
    subtitle: "Marketplace · COVID-era Startup",
    category: "Marketplace · Ops",
    emoji: "🚗",
    accentColor: "text-emerald-600",
    borderHover: "hover:border-emerald-200",
    tagBg: "bg-emerald-50 border-emerald-100 text-emerald-600",
    metrics: ["80% Retention", "COVID Launch"],
    problem:
      "During COVID-19, demand for contactless driver services surged while existing platforms failed to reliably match supply with demand or retain customers.",
    solution:
      "Built and operated a service platform from the ground up — identifying unmet needs, establishing operations workflows, and iterating on the model based on direct customer feedback.",
    impact: [
      "Achieved 80% customer retention in a highly price-sensitive market",
      "Identified and exploited a COVID-era gap in professional driver services",
      "Established operations and quality control that scaled without manual overhead",
    ],
    tags: ["Marketplace", "Operations", "Retention", "Growth"],
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-50px" })
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -3 }}
      className={`bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden ${project.borderHover}`}
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-start gap-3">
            <span className="text-2xl">{project.emoji}</span>
            <div>
              <h3 className="font-bold text-gray-900 text-base leading-tight mb-0.5">{project.title}</h3>
              <p className="text-xs text-gray-400">{project.subtitle}</p>
            </div>
          </div>
          <span className={`text-xs font-medium px-2 py-1 rounded-md border flex-shrink-0 ${project.tagBg}`}>
            {project.category}
          </span>
        </div>

        {/* Metrics */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.metrics.map((m) => (
            <span
              key={m}
              className={`text-xs px-2.5 py-1 rounded-full border font-semibold ${project.tagBg}`}
            >
              {m}
            </span>
          ))}
        </div>

        {/* Case study blocks */}
        <div className="space-y-3">
          <div className="flex items-start gap-2.5 p-3 rounded-lg bg-red-50 border border-red-100">
            <AlertTriangle className="w-3.5 h-3.5 text-red-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold text-red-600 uppercase tracking-wider mb-1">Problem</p>
              <p className="text-xs text-gray-600 leading-relaxed">{project.problem}</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-3 rounded-lg bg-indigo-50 border border-indigo-100">
            <Lightbulb className="w-3.5 h-3.5 text-indigo-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-1">Solution</p>
              <p className="text-xs text-gray-600 leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex items-start gap-2.5 p-3 rounded-lg bg-emerald-50 border border-emerald-100">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wider mb-2">Impact</p>
                    <ul className="space-y-1.5">
                      {project.impact.map((item, i) => (
                        <li key={i} className="text-xs text-gray-600 flex items-start gap-1.5">
                          <span className="text-emerald-500 mt-0.5 flex-shrink-0">→</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="text-xs px-2 py-0.5 rounded bg-gray-100 text-gray-500">
                {tag}
              </span>
            ))}
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className={`flex items-center gap-1 text-xs font-medium transition-colors ${project.accentColor} hover:opacity-70`}
          >
            {expanded ? "Less" : "See Impact"}
            <motion.div
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="w-3.5 h-3.5" />
            </motion.div>
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <Badge variant="violet" className="mb-4">Case Studies</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Products I&apos;ve{" "}
            <span className="gradient-text">owned &amp; shipped</span>
          </h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-lg">
            Each product represents a business problem diagnosed, a solution architected with
            the team, and an outcome measured and owned.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
