"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Target, Users, TrendingUp, Layers, Brain, GitMerge } from "lucide-react"

const domains = [
  {
    icon: Target,
    title: "Product Strategy",
    description: "Translating business vision into prioritized, executable roadmaps that align stakeholders and engineering.",
    color: "indigo",
  },
  {
    icon: Users,
    title: "Team Leadership",
    description: "Leading 10–15 person cross-functional teams through complex delivery cycles with clarity and velocity.",
    color: "violet",
  },
  {
    icon: TrendingUp,
    title: "Growth & Metrics",
    description: "Owning KPIs, defining success criteria, and driving continuous improvement through data and feedback.",
    color: "blue",
  },
  {
    icon: Layers,
    title: "SaaS Delivery",
    description: "End-to-end product execution from ideation to cloud deployment, ensuring quality at every stage.",
    color: "emerald",
  },
  {
    icon: Brain,
    title: "AI-Driven Products",
    description: "Defining requirements and overseeing delivery for AI-powered UIs, models, and intelligent workflows.",
    color: "amber",
  },
  {
    icon: GitMerge,
    title: "Agile Execution",
    description: "Running lean sprints, grooming backlogs, and eliminating blockers before they become rework.",
    color: "rose",
  },
]

const colorMap: Record<string, { card: string; icon: string; iconBg: string }> = {
  indigo: { card: "border-indigo-100 hover:border-indigo-200", icon: "text-indigo-600", iconBg: "bg-indigo-50" },
  violet: { card: "border-violet-100 hover:border-violet-200", icon: "text-violet-600", iconBg: "bg-violet-50" },
  blue:   { card: "border-blue-100 hover:border-blue-200",     icon: "text-blue-600",   iconBg: "bg-blue-50"   },
  emerald:{ card: "border-emerald-100 hover:border-emerald-200",icon: "text-emerald-600",iconBg: "bg-emerald-50"},
  amber:  { card: "border-amber-100 hover:border-amber-200",   icon: "text-amber-600",  iconBg: "bg-amber-50"  },
  rose:   { card: "border-rose-100 hover:border-rose-200",     icon: "text-rose-600",   iconBg: "bg-rose-50"   },
}

function DomainCard({ item, index }: { item: typeof domains[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const Icon = item.icon
  const c = colorMap[item.color]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -3 }}
      className={`bg-white rounded-xl border p-5 transition-all duration-200 shadow-sm hover:shadow-md ${c.card}`}
    >
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-4 ${c.iconBg}`}>
        <Icon className={`w-4.5 h-4.5 ${c.icon}`} style={{ width: 18, height: 18 }} />
      </div>
      <h3 className="font-semibold text-gray-900 text-sm mb-1.5">{item.title}</h3>
      <p className="text-xs text-gray-500 leading-relaxed">{item.description}</p>
    </motion.div>
  )
}

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-14"
        >
          <Badge variant="default" className="mb-4">About Me</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
            A product thinker who{" "}
            <span className="gradient-text">ships with conviction</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl">
            <p className="text-gray-500 leading-relaxed text-sm sm:text-base">
              I&apos;m a product-focused leader who bridges the gap between business intent and engineering
              execution. With 2+ years of hands-on SaaS delivery, I&apos;ve built a track record of turning
              ambiguous requirements into{" "}
              <span className="text-gray-800 font-medium">shipped products with measurable outcomes.</span>
            </p>
            <p className="text-gray-500 leading-relaxed text-sm sm:text-base">
              My edge? I&apos;ve been an engineer — which means I write requirements that engineers
              respect, catch technical debt before it becomes product debt, and communicate across
              both worlds without losing signal.
            </p>
          </div>
        </motion.div>

        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-xs uppercase tracking-widest text-gray-400 mb-5 font-medium"
          >
            Core Domains
          </motion.p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {domains.map((domain, i) => (
              <DomainCard key={domain.title} item={domain} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
