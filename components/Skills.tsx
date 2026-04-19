"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    title: "Product Management",
    color: "indigo",
    skills: [
      { name: "Backlog Management", level: 95 },
      { name: "User Story Mapping", level: 92 },
      { name: "Product Roadmapping", level: 90 },
      { name: "PRD Writing", level: 88 },
      { name: "Acceptance Criteria", level: 90 },
      { name: "Feature Prioritization", level: 87 },
    ],
  },
  {
    title: "Agile & Delivery",
    color: "violet",
    skills: [
      { name: "Sprint Planning", level: 95 },
      { name: "Scrum", level: 93 },
      { name: "Retrospectives", level: 88 },
      { name: "Kanban", level: 85 },
      { name: "Release Management", level: 84 },
      { name: "Risk Management", level: 82 },
    ],
  },
  {
    title: "Tools & Platforms",
    color: "blue",
    skills: [
      { name: "Notion", level: 92 },
      { name: "Jira", level: 90 },
      { name: "GitHub Boards", level: 88 },
      { name: "Vercel", level: 80 },
      { name: "Figma", level: 78 },
      { name: "Shopify", level: 75 },
    ],
  },
  {
    title: "Technical Acumen",
    color: "emerald",
    skills: [
      { name: "UI/UX Design Principles", level: 80 },
      { name: "API Understanding", level: 78 },
      { name: "SQL & Data Analysis", level: 75 },
      { name: "SaaS Architecture", level: 75 },
      { name: "AI Model Integration", level: 72 },
      { name: "Cloud (AWS)", level: 70 },
    ],
  },
]

const tools = [
  { name: "Jira", icon: "🔵" },
  { name: "Notion", icon: "⬛" },
  { name: "Figma", icon: "🎨" },
  { name: "GitHub", icon: "🐙" },
  { name: "Vercel", icon: "▲" },
  { name: "AWS", icon: "☁️" },
  { name: "Shopify", icon: "🛍️" },
  { name: "SQL", icon: "🗄️" },
  { name: "Slack", icon: "💬" },
  { name: "Miro", icon: "🟡" },
  { name: "ChatGPT", icon: "🤖" },
  { name: "Linear", icon: "🔷" },
]

const colorMap: Record<string, { bar: string; text: string; border: string }> = {
  indigo: { bar: "bg-indigo-500", text: "text-indigo-600", border: "border-indigo-100" },
  violet: { bar: "bg-violet-500", text: "text-violet-600", border: "border-violet-100" },
  blue:   { bar: "bg-blue-500",   text: "text-blue-600",   border: "border-blue-100"   },
  emerald:{ bar: "bg-emerald-500",text: "text-emerald-600",border: "border-emerald-100" },
}

function SkillBar({ name, level, color, delay, inView }: {
  name: string; level: number; color: string; delay: number; inView: boolean
}) {
  return (
    <div className="mb-3.5">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs text-gray-600">{name}</span>
        <span className={`text-xs font-semibold ${colorMap[color].text}`}>{level}%</span>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 0.9, delay, ease: "easeOut" }}
          className={`h-full rounded-full ${colorMap[color].bar}`}
        />
      </div>
    </div>
  )
}

function SkillCategory({ cat, catIdx }: { cat: typeof skillCategories[0]; catIdx: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: catIdx * 0.1 }}
      className={`bg-white rounded-xl border p-5 shadow-sm ${colorMap[cat.color].border}`}
    >
      <h3 className={`font-semibold text-xs uppercase tracking-wider mb-5 ${colorMap[cat.color].text}`}>
        {cat.title}
      </h3>
      {cat.skills.map((skill, i) => (
        <SkillBar
          key={skill.name}
          name={skill.name}
          level={skill.level}
          color={cat.color}
          delay={catIdx * 0.1 + i * 0.07}
          inView={inView}
        />
      ))}
    </motion.div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="skills" className="py-24 bg-slate-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <Badge variant="cyan" className="mb-4">Skills</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            The toolkit of a{" "}
            <span className="gradient-text-cyan">product craftsperson</span>
          </h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-lg">
            Deep in product practice, fluent in engineering context. The combination
            lets me make better decisions faster than a purely process-focused PM.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {skillCategories.map((cat, catIdx) => (
            <SkillCategory key={cat.title} cat={cat} catIdx={catIdx} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-4 font-medium">
            Tools I Use Daily
          </p>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool, i) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.45 + i * 0.04 }}
                whileHover={{ y: -2 }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white rounded-lg border border-gray-200 shadow-sm hover:border-gray-300 hover:shadow-md transition-all cursor-default"
              >
                <span className="text-sm">{tool.icon}</span>
                <span className="text-xs text-gray-600 font-medium">{tool.name}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
