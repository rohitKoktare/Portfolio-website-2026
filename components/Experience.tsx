"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Building2, Calendar, MapPin, ArrowUpRight } from "lucide-react"

const experiences = [
  {
    role: "Project Manager",
    company: "301io",
    period: "Jul 2025 – Present",
    location: "Pune, India",
    description: "US-based product company delivering in-house SaaS solutions and managing complex client engagements end-to-end.",
    highlights: [
      "Orchestrated delivery for a 15-member cross-functional Agile team — owning backlog prioritization, sprint cadences, and release execution",
      "Slashed engineering rework by 20% by tightening requirements definition, acceptance criteria, and stakeholder sign-off workflows",
      "Accelerated team delivery velocity by 15% through structured sprint planning and proactive blocker removal",
      "Shipped cloud-native SaaS releases on AWS serverless infrastructure with zero critical post-release defects",
    ],
    tags: ["Agile", "SaaS", "AWS", "Backlog Management", "Stakeholder Alignment"],
    current: true,
    dotColor: "bg-indigo-500",
    companyColor: "text-indigo-600",
  },
  {
    role: "Associate Project Manager",
    company: "Zero8.Dev",
    period: "Jan 2024 – Jun 2025",
    location: "Remote",
    description: "Bootstrapped software studio building web, mobile, and SaaS applications across multiple client verticals.",
    highlights: [
      "Owned end-to-end lifecycle of 6+ SaaS and web products — from requirements to delivery — prioritizing features by business impact",
      "Managed stakeholder communication across 8+ stakeholders and a 10-member engineering team with consistent satisfaction",
      "Built a scalable project framework (onboarding → execution → closure) adopted across all new client engagements",
      "Contributed individually to 2 products as an embedded PM, handling scope, issues, and stakeholder escalations directly",
    ],
    tags: ["SaaS", "Web Apps", "Scrum", "PRD", "Stakeholder Management"],
    current: false,
    dotColor: "bg-violet-500",
    companyColor: "text-violet-600",
  },
  {
    role: "Software Engineer",
    company: "Godspeed",
    period: "Jan 2023 – Dec 2023",
    location: "Remote",
    description: "Product company building next-gen microservice frameworks for backend engineering teams.",
    highlights: [
      "Built a VS Code extension that increased developer coding speed by 70% and reduced syntax errors by 50%",
      "Authored VS Code documentation that measurably reduced onboarding time for new engineers",
      "Converted legacy Python codebases to YAML-based Godspeed format with Frappe, improving data security posture",
    ],
    tags: ["VS Code Extension", "TypeScript", "Frappe", "Technical Writing"],
    current: false,
    dotColor: "bg-blue-500",
    companyColor: "text-blue-600",
  },
]

function ExperienceCard({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="relative pl-8 pb-10 last:pb-0"
    >
      {/* Timeline vertical line */}
      {index < experiences.length - 1 && (
        <div className="absolute left-[11px] top-6 bottom-0 w-px bg-gray-200" />
      )}

      {/* Dot */}
      <div className={`absolute left-0 top-1.5 w-6 h-6 rounded-full border-2 border-white shadow-sm flex items-center justify-center ${exp.dotColor}`}>
        <div className="w-2 h-2 rounded-full bg-white" />
      </div>

      {/* Card */}
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ duration: 0.15 }}
        className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200"
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-bold text-gray-900 text-base">{exp.role}</h3>
              {exp.current && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-medium">
                  Current
                </span>
              )}
            </div>
            <div className={`flex items-center gap-1.5 text-sm font-medium ${exp.companyColor}`}>
              <Building2 className="w-3.5 h-3.5" />
              {exp.company}
            </div>
          </div>
          <div className="flex flex-col items-start sm:items-end gap-0.5">
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <Calendar className="w-3 h-3" />
              {exp.period}
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <MapPin className="w-3 h-3" />
              {exp.location}
            </div>
          </div>
        </div>

        <p className="text-xs text-gray-400 italic mb-4">{exp.description}</p>

        <ul className="space-y-2 mb-5">
          {exp.highlights.map((h, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.12 + i * 0.07 + 0.25 }}
              className="flex items-start gap-2 text-sm text-gray-600"
            >
              <ArrowUpRight className="w-3.5 h-3.5 text-indigo-500 mt-0.5 flex-shrink-0" />
              {h}
            </motion.li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5">
          {exp.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-md bg-gray-50 border border-gray-200 text-gray-500 font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="experience" className="py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <Badge variant="default" className="mb-4">Experience</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Where I&apos;ve created{" "}
            <span className="gradient-text">impact</span>
          </h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-lg">
            From shipping a developer tool used daily by engineers, to managing cross-functional SaaS
            teams — every role shaped how I think about product.
          </p>
        </motion.div>

        <div>
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.company} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
