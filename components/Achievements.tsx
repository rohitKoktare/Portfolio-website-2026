"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, Package, Zap, Users, Star } from "lucide-react"

const achievements = [
  {
    icon: TrendingUp,
    metric: "80%",
    label: "Customer Retention",
    context: "Driver Service Platform",
    description:
      "Built and scaled a service marketplace during COVID-19, achieving industry-leading retention through customer-centric iteration.",
    color: "emerald",
  },
  {
    icon: Package,
    metric: "₹1L+",
    label: "Sales in 90 Days",
    context: "Amazon.in E-Commerce",
    description:
      "Launched and scaled a product to ₹1 lakh in revenue within 3 months through data-driven listing optimization.",
    color: "amber",
  },
  {
    icon: Zap,
    metric: "70%",
    label: "Dev Speed Increase",
    context: "Godspeed VS Code Extension",
    description:
      "Built a VS Code extension that measurably increased coding speed while reducing configuration errors by 50%.",
    color: "blue",
  },
  {
    icon: TrendingUp,
    metric: "20%",
    label: "Rework Reduction",
    context: "301io Engineering Team",
    description:
      "Reduced engineering rework by 20% at 301io through tighter requirements and faster stakeholder alignment.",
    color: "indigo",
  },
  {
    icon: Package,
    metric: "6+",
    label: "Products Shipped",
    context: "Zero8.Dev Portfolio",
    description:
      "Owned end-to-end delivery of 6+ SaaS and web products, managing full lifecycle from definition to delivery.",
    color: "violet",
  },
  {
    icon: Users,
    metric: "45+",
    label: "Users Onboarded",
    context: "Avkash Leave Management",
    description:
      "Onboarded 3 teams totaling 45+ users post-launch, with structured feedback driving continuous improvement.",
    color: "rose",
  },
]

const colorMap: Record<string, { metric: string; icon: string; iconBg: string; topBar: string; border: string }> = {
  emerald:{ metric:"text-emerald-600", icon:"text-emerald-600", iconBg:"bg-emerald-50", topBar:"bg-emerald-500", border:"border-emerald-100 hover:border-emerald-200" },
  amber:  { metric:"text-amber-600",   icon:"text-amber-600",   iconBg:"bg-amber-50",   topBar:"bg-amber-400",   border:"border-amber-100 hover:border-amber-200"   },
  blue:   { metric:"text-blue-600",    icon:"text-blue-600",    iconBg:"bg-blue-50",    topBar:"bg-blue-500",    border:"border-blue-100 hover:border-blue-200"     },
  indigo: { metric:"text-indigo-600",  icon:"text-indigo-600",  iconBg:"bg-indigo-50",  topBar:"bg-indigo-500",  border:"border-indigo-100 hover:border-indigo-200" },
  violet: { metric:"text-violet-600",  icon:"text-violet-600",  iconBg:"bg-violet-50",  topBar:"bg-violet-500",  border:"border-violet-100 hover:border-violet-200" },
  rose:   { metric:"text-rose-600",    icon:"text-rose-600",    iconBg:"bg-rose-50",    topBar:"bg-rose-500",    border:"border-rose-100 hover:border-rose-200"     },
}

function AchievementCard({ a, index }: { a: typeof achievements[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-40px" })
  const Icon = a.icon
  const c = colorMap[a.color]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: index * 0.09 }}
      whileHover={{ y: -4 }}
      className={`bg-white rounded-xl border shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden ${c.border}`}
    >
      {/* Colored top stripe */}
      <div className={`h-1 ${c.topBar}`} />
      <div className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${c.iconBg}`}>
            <Icon className={`w-4 h-4 ${c.icon}`} />
          </div>
          <span className={`text-3xl font-bold tabular-nums ${c.metric}`}>{a.metric}</span>
        </div>
        <h3 className="font-semibold text-gray-900 text-sm mb-0.5">{a.label}</h3>
        <p className="text-xs text-gray-400 font-medium mb-3">{a.context}</p>
        <p className="text-xs text-gray-500 leading-relaxed">{a.description}</p>
      </div>
    </motion.div>
  )
}

export default function Achievements() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="achievements" className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <Badge variant="success" className="mb-4">Impact</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Numbers that{" "}
            <span className="gradient-text">tell the story</span>
          </h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-lg">
            Product ownership isn&apos;t about activity — it&apos;s about outcomes. Here are
            the metrics I&apos;m proud to have driven directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {achievements.map((a, i) => (
            <AchievementCard key={a.label} a={a} index={i} />
          ))}
        </div>

        {/* Education + Cert */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, delay: 0.55 }}
          className="grid md:grid-cols-2 gap-4"
        >
          <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-3 font-medium">Education</p>
            <h3 className="font-semibold text-gray-900 text-sm mb-0.5">Bachelor of Engineering</h3>
            <p className="text-sm text-gray-500">Modern College of Engineering, Pune</p>
            <p className="text-xs text-gray-400 mt-1">Savitribai Phule Pune University · 2018 – 2022</p>
          </div>
          <div className="bg-white rounded-xl border border-indigo-100 shadow-sm p-5">
            <p className="text-xs uppercase tracking-widest text-gray-400 mb-3 font-medium">Certification</p>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center flex-shrink-0">
                <Star className="w-4 h-4 text-indigo-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-sm mb-0.5">
                  Google Project Management Certificate
                </h3>
                <p className="text-xs text-gray-500">Product management fundamentals · 2025</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
