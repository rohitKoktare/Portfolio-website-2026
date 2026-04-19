"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowRight,
  Mail,
  Download,
  MapPin,
  Briefcase,
  Zap,
  Layers,
  Brain,
} from "lucide-react"
import { Button } from "@/components/ui/button"

// ─── Data ─────────────────────────────────────────────────────────────────────

const roles = [
  "Product Owner",
  "Product Manager",
  "Agile Practitioner",
  "Product Thinker",
]

const stats = [
  { value: "2+",  label: "Years Experience"  },
  { value: "6+",  label: "Products Shipped"  },
  { value: "20%", label: "Rework Reduction"  },
  { value: "15",  label: "Team Members Led"  },
]

const floatingBadges = [
  {
    label: "Agile",
    Icon: Zap,
    color: "text-indigo-600 bg-white border-indigo-200 shadow-indigo-100",
    position: "-top-3 -left-4 sm:-left-12",
    delay: 0,
    float: "float-a",
  },
  {
    label: "SaaS",
    Icon: Layers,
    color: "text-violet-600 bg-white border-violet-200 shadow-violet-100",
    position: "-bottom-3 -left-4 sm:-left-12",
    delay: 0.5,
    float: "float-b",
  },
  {
    label: "Product",
    Icon: Briefcase,
    color: "text-blue-600 bg-white border-blue-200 shadow-blue-100",
    position: "-top-3 -right-4 sm:-right-12",
    delay: 0.25,
    float: "float-c",
  },
  {
    label: "AI Products",
    Icon: Brain,
    color: "text-emerald-600 bg-white border-emerald-200 shadow-emerald-100",
    position: "-bottom-3 -right-4 sm:-right-12",
    delay: 0.75,
    float: "float-d",
  },
]

// ─── Animation variants ────────────────────────────────────────────────────────

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show:   { opacity: 1, y: 0,  transition: { duration: 0.5, ease: "easeOut" } },
}

const roleVariants = {
  enter:  { opacity: 0, y: 14 },
  center: { opacity: 1, y: 0, transition: { duration: 0.38, ease: "easeOut" } },
  exit:   { opacity: 0, y: -14, transition: { duration: 0.28, ease: "easeIn" } },
}

// ─── Profile image ─────────────────────────────────────────────────────────────

function ProfileImage() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, x: 24 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ duration: 0.65, delay: 0.3, ease: "easeOut" }}
      className="relative flex items-center justify-center select-none"
    >
      {/* Outer glow ring */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-300 via-violet-200 to-blue-200 blur-3xl opacity-40 scale-110 pointer-events-none" />

      {/* Secondary decorative ring */}
      <div className="absolute w-[110%] h-[110%] rounded-full border border-indigo-100 pointer-events-none" />
      <div className="absolute w-[122%] h-[122%] rounded-full border border-dashed border-indigo-100/60 pointer-events-none" />

      {/* Floating badges */}
      {floatingBadges.map((badge, i) => {
        const Icon = badge.Icon
        return (
          <motion.div
            key={badge.label}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8 + badge.delay, duration: 0.4, ease: "backOut" }}
            className={`absolute z-20 hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold shadow-md whitespace-nowrap ${badge.color} ${badge.position} badge-float-${i}`}
          >
            <Icon className="w-3 h-3" />
            {badge.label}
          </motion.div>
        )
      })}

      {/* Photo */}
      <motion.div
        whileHover={{ scale: 1.04, y: -6 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="relative z-10 w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden shadow-2xl border-4 border-white ring-1 ring-indigo-100"
        style={{}}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/image_2.png"
          alt="Rohit Koktare — Product Owner"
          className="w-full h-full object-cover object-top"
          onError={(e) => {
            // Fallback initials if image not found
            const target = e.currentTarget
            target.style.display = "none"
            const parent = target.parentElement
            if (parent) {
              parent.classList.add(
                "bg-gradient-to-br", "from-indigo-100", "via-violet-50", "to-blue-100",
                "flex", "items-center", "justify-center"
              )
              parent.innerHTML =
                `<span class="text-5xl font-bold gradient-text select-none">RK</span>`
            }
          }}
        />
      </motion.div>
    </motion.div>
  )
}

// ─── Main hero ─────────────────────────────────────────────────────────────────

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(
      () => setRoleIndex((prev) => (prev + 1) % roles.length),
      2600
    )
    return () => clearInterval(timer)
  }, [])

  const handleScroll = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-white">
      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid opacity-50 pointer-events-none" />

      {/* Top-center glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full blur-[150px] opacity-[0.07] bg-indigo-400 pointer-events-none" />
      {/* Right-side glow */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[700px] rounded-full blur-[130px] opacity-[0.05] bg-violet-400 pointer-events-none" />

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">

        {/* ── Two-column layout ── */}
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* LEFT — text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="flex flex-col items-start text-left order-2 lg:order-1"
          >
            {/* Open-to-work pill */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Open to Product Roles
              </span>
            </motion.div>

            {/* Greeting + Name */}
            <motion.div variants={itemVariants} className="mb-3">
              <p className="text-sm font-medium text-gray-400 mb-1.5 tracking-wide">
                Hi there, I&apos;m
              </p>
              <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.08]">
                Rohit{" "}
                <span className="gradient-text">Koktare</span>
              </h1>
            </motion.div>

            {/* Rotating role */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-2 mb-5 h-9 overflow-hidden"
            >
              <span className="text-base sm:text-lg font-medium text-gray-400 flex-shrink-0">
                I&apos;m a
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIndex}
                  variants={roleVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="text-base sm:text-lg font-bold gradient-text whitespace-nowrap"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="text-gray-500 text-sm sm:text-base leading-relaxed mb-7 max-w-md"
            >
              I build and scale digital products that solve real user problems and
              drive{" "}
              <span className="text-gray-800 font-semibold">
                measurable business impact
              </span>{" "}
              — across SaaS, AI, and Agile teams.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-3 mb-6"
            >
              <Button
                size="lg"
                onClick={() => handleScroll("#projects")}
                className="gap-2 group"
              >
                View My Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Button>
              {/* <Button variant="outline" size="lg" asChild className="gap-2">
                <a href="/resume.pdf" download="Rohit_Koktare_Resume.pdf">
                  <Download className="w-4 h-4" />
                  Resume
                </a>
              </Button> */}
              {/* <Button
                variant="ghost"
                size="lg"
                onClick={() => handleScroll("#contact")}
                className="gap-2 text-gray-500 hover:text-gray-800"
              >
                <Mail className="w-4 h-4" />
                Contact
              </Button> */}
            </motion.div>

            {/* Location */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-1.5 text-xs text-gray-400"
            >
              <MapPin className="w-3 h-3 text-gray-400" />
              Pune, Maharashtra, India
            </motion.div>
          </motion.div>

          {/* RIGHT — photo */}
          <div className="flex justify-center lg:justify-end order-1 lg:order-2 py-8 sm:py-0">
            <ProfileImage />
          </div>
        </div>

        {/* ── Stats strip ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.8 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-px border border-gray-200 rounded-2xl overflow-hidden bg-gray-200 shadow-sm"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 + i * 0.07 }}
              className="bg-white px-6 py-5 text-center hover:bg-gray-50 transition-colors"
            >
              <div className="text-2xl font-bold text-gray-900 mb-0.5">{stat.value}</div>
              <div className="text-xs text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-gray-300 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-indigo-400" />
        </motion.div>
      </motion.div>
    </section>
  )
}
