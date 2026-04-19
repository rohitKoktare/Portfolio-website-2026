import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Rohit Koktare — Product Owner & Project Manager",
  description:
    "Product Owner and Project Manager specializing in SaaS products, AI-driven solutions, and cross-functional team leadership. 2+ years shipping impactful products.",
  keywords: [
    "Product Owner",
    "Project Manager",
    "SaaS",
    "Agile",
    "Product Management",
    "Rohit Koktare",
  ],
  authors: [{ name: "Rohit Koktare" }],
  openGraph: {
    title: "Rohit Koktare — Product Owner & Project Manager",
    description:
      "Shipping products that drive measurable impact. SaaS | AI | Agile.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900">{children}</body>
    </html>
  )
}
