"use client"

import { useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Mail, Github, Phone, MapPin, ArrowRight, Copy, Check } from "lucide-react"

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: "rohitkoktarebugatti@gmail.com",
    href: "mailto:rohitkoktarebugatti@gmail.com",
    color: "indigo",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 7517476727",
    href: "tel:+917517476727",
    color: "violet",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/rohitKoktare",
    href: "https://github.com/rohitKoktare",
    color: "blue",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Pune, Maharashtra, India",
    href: null,
    color: "emerald",
  },
]

const colorMap: Record<string, string> = {
  indigo: "text-indigo-600 bg-indigo-50 border-indigo-100",
  violet: "text-violet-600 bg-violet-50 border-violet-100",
  blue:   "text-blue-600 bg-blue-50 border-blue-100",
  emerald:"text-emerald-600 bg-emerald-50 border-emerald-100",
}

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText("rohitkoktarebugatti@gmail.com")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <Badge variant="default" className="mb-4">Let&apos;s Talk</Badge>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Ready to build something{" "}
            <span className="gradient-text">impactful?</span>
          </h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-md mx-auto">
            I&apos;m actively exploring Product Owner and PM roles at high-growth SaaS companies
            and startups. If you&apos;re building something meaningful, let&apos;s talk.
          </p>
        </motion.div>

        {/* CTA card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="bg-white rounded-2xl border border-indigo-100 shadow-sm p-8 mb-6 text-center"
        >
          <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center mx-auto mb-4">
            <Mail className="w-5 h-5 text-white" />
          </div>
          <h3 className="font-bold text-gray-900 text-lg mb-1.5">Drop me a line</h3>
          <p className="text-gray-500 text-sm mb-6 max-w-xs mx-auto">
            Whether it&apos;s a full-time role, contract, or just a conversation about product — my
            inbox is open.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button size="lg" asChild className="gap-2 group">
              <a href="mailto:rohitkoktarebugatti@gmail.com">
                Send Email
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </Button>
            <Button variant="outline" size="lg" onClick={copyEmail} className="gap-2">
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span className="text-emerald-600">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  Copy Email
                </>
              )}
            </Button>
          </div>
        </motion.div>

        {/* Contact grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-12">
          {contactMethods.map((method, i) => {
            const Icon = method.icon
            const content = (
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                whileHover={{ y: -2 }}
                className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300 p-4 flex items-center gap-3 transition-all duration-150 group cursor-pointer"
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center border ${colorMap[method.color]}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-400 font-medium mb-0.5">{method.label}</p>
                  <p className="text-sm text-gray-700 truncate group-hover:text-gray-900 transition-colors">
                    {method.value}
                  </p>
                </div>
              </motion.div>
            )

            return method.href ? (
              <a
                key={method.label}
                href={method.href}
                target={method.href.startsWith("http") ? "_blank" : undefined}
                rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {content}
              </a>
            ) : (
              <div key={method.label}>{content}</div>
            )
          })}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <div className="h-px bg-gray-200 mb-6" />
          <p className="text-xs text-gray-400">
            Built with Next.js · TypeScript · Tailwind CSS · Framer Motion
          </p>
          <p className="text-xs text-gray-300 mt-1">
            © {new Date().getFullYear()} Rohit Koktare
          </p>
        </motion.div>
      </div>
    </section>
  )
}
