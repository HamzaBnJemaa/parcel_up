import type React from "react"
import type { Metadata } from "next"
import { Montserrat, Bebas_Neue } from "next/font/google"
import localFont from "next/font/local"
import { Analytics } from "@vercel/analytics/next"
import { SmoothScroll } from "@/components/smooth-scroll"
import { GlobalCursor } from "@/components/global-cursor"
import "./globals.css"

const montserrat = Montserrat({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-montserrat",
})
const bebasNeue = Bebas_Neue({ weight: "400", subsets: ["latin"], variable: "--font-bebas" })
const moonWalk = localFont({
  src: "../public/Moon Walk Font/Moon Walk.otf",
  weight: "400",
  style: "normal",
  variable: "--font-moon-walk",
  display: "swap",
})

export const metadata: Metadata = {
  title: "SIGNAL — Experimental Creative Studio",
  description:
    "Interface studies in controlled environments. We design systems that behave, not just screens that display.",
  generator: "v0.app",
  icons: {
    icon: "/parcelup.png",
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark bg-background">
      <body
        className={`${montserrat.variable} ${bebasNeue.variable} ${moonWalk.variable} font-sans antialiased overflow-x-hidden cursor-none`}
      >
        <div className="noise-overlay" aria-hidden="true" />
        <GlobalCursor />
        <SmoothScroll>{children}</SmoothScroll>
        <Analytics />
      </body>
    </html>
  )
}
