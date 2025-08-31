import type React from "react"
import type { Metadata } from "next"
import { Orbitron, Exo_2 } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { PageTransition } from "@/components/page-transition"
import { FloatingElements } from "@/components/floating-elements"
import { ScrollAnimations } from "@/components/scroll-animations"
import { CursorGlow } from "@/components/cursor-glow"
import "./globals.css"

const orbitron = Orbitron({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-orbitron",
})

const exo2 = Exo_2({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-exo2",
})

export const metadata: Metadata = {
  title: "Zyra~i | AI-Integrated Web & Mobile Development",
  description: "Futuristic web and mobile app development company specializing in AI-integrated applications",
  icons: {
    icon: "/logo/logo.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${orbitron.variable} ${exo2.variable} antialiased`}>
        <CursorGlow />
        <FloatingElements />
        <ScrollAnimations />
        <PageTransition>
          <Suspense fallback={null}>{children}</Suspense>
        </PageTransition>
        <Analytics />
      </body>
    </html>
  )
}
