"use client"

import { useRef, useEffect } from "react"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Mail, Phone, MapPin, Instagram } from "lucide-react"
import { BitmapChevron } from "@/components/bitmap-chevron"
import { ParcelUpWordmark } from "@/components/parcelup-wordmark"

gsap.registerPlugin(ScrollTrigger)

export function ColophonSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const contactGridRef = useRef<HTMLDivElement>(null)
  const creditsGridRef = useRef<HTMLDivElement>(null)
  const footerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { x: -60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }

      if (contactGridRef.current) {
        const items = contactGridRef.current.querySelectorAll(":scope > *")
        gsap.fromTo(
          items,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: contactGridRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }

      if (creditsGridRef.current) {
        const columns = creditsGridRef.current.querySelectorAll(":scope > div")
        gsap.fromTo(
          columns,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: creditsGridRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }

      if (footerRef.current) {
        gsap.fromTo(
          footerRef.current,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 95%",
              toggleActions: "play none none reverse",
            },
          },
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer
      ref={sectionRef}
      id="colophon"
      className="relative py-32 pb-16 pl-6 md:pl-28 pr-6 md:pr-12 border-t border-border/30"
    >
      {/* Section header */}
      <div
        ref={headerRef}
        className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
      >
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
            08 / Colophon
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-moon-walk)] text-5xl md:text-7xl tracking-tight">
            CREDITS
          </h2>
        </div>
        <p className="max-w-xs font-mono text-xs text-muted-foreground md:text-right leading-relaxed">
          <ParcelUpWordmark /> — Digital studio crafting modern web, 3D, AI, and interface
          experiences.
        </p>
      </div>

      {/* Primary Contact Details Strip */}
      <div
        ref={contactGridRef}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-border/40"
      >
        {/* Email */}
        <a
          href="mailto:parcelup@gmail.com"
          className="group relative flex flex-col justify-between p-6 md:p-8 border-b sm:border-r lg:border-b-0 border-border/40 transition-colors duration-300 hover:bg-card"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <Mail className="w-3.5 h-3.5 text-muted-foreground group-hover:text-accent transition-colors duration-300" />
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Email
              </span>
            </div>
            <span className="font-mono text-[10px] text-muted-foreground/40 group-hover:text-accent transition-colors duration-300">
              01
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs text-foreground group-hover:text-accent transition-colors duration-300 break-all">
              parcelup@gmail.com
            </span>
            <BitmapChevron className="w-3.5 h-3.5 flex-shrink-0 text-muted-foreground/40 group-hover:text-accent transition-transform duration-300 group-hover:rotate-45" />
          </div>
        </a>

        {/* Phone */}
        <a
          href="tel:+1234567890"
          className="group relative flex flex-col justify-between p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-border/40 transition-colors duration-300 hover:bg-card"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <Phone className="w-3.5 h-3.5 text-muted-foreground group-hover:text-accent transition-colors duration-300" />
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Phone
              </span>
            </div>
            <span className="font-mono text-[10px] text-muted-foreground/40 group-hover:text-accent transition-colors duration-300">
              02
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs text-foreground group-hover:text-accent transition-colors duration-300">
              +1 (234) 567-890
            </span>
            <BitmapChevron className="w-3.5 h-3.5 flex-shrink-0 text-muted-foreground/40 group-hover:text-accent transition-transform duration-300 group-hover:rotate-45" />
          </div>
        </a>

        {/* Address */}
        <div className="group relative flex flex-col justify-between p-6 md:p-8 border-b sm:border-b-0 sm:border-r border-border/40 transition-colors duration-300 hover:bg-card">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <MapPin className="w-3.5 h-3.5 text-muted-foreground group-hover:text-accent transition-colors duration-300" />
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Address
              </span>
            </div>
            <span className="font-mono text-[10px] text-muted-foreground/40">03</span>
          </div>
          <address className="not-italic font-mono text-xs text-foreground/85 leading-relaxed">
            123 Design Street, Studio 45B
            <br />
            San Francisco, CA 94102
          </address>
        </div>

        {/* Social / Instagram */}
        <a
          href="https://instagram.com/parcelup"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex flex-col justify-between p-6 md:p-8 transition-colors duration-300 hover:bg-card"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2.5">
              <Instagram className="w-3.5 h-3.5 text-muted-foreground group-hover:text-accent transition-colors duration-300" />
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Instagram
              </span>
            </div>
            <span className="font-mono text-[10px] text-muted-foreground/40 group-hover:text-accent transition-colors duration-300">
              04
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs text-foreground group-hover:text-accent transition-colors duration-300">
              @parcelup
            </span>
            <BitmapChevron className="w-3.5 h-3.5 flex-shrink-0 text-muted-foreground/40 group-hover:text-accent transition-transform duration-300 group-hover:rotate-45" />
          </div>
        </a>
      </div>

      {/* Multi-column credits layout */}
      <div
        ref={creditsGridRef}
        className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
      >
        {/* Studio */}
        <div>
          <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Studio
          </h4>
          <ul className="space-y-2">
            <li className="font-mono text-xs text-foreground/80">
              <ParcelUpWordmark />
            </li>
            <li className="font-mono text-xs text-foreground/80">Remote &amp; Worldwide</li>
          </ul>
        </div>

        {/* Stack */}
        <div>
          <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Stack
          </h4>
          <ul className="space-y-2">
            <li className="font-mono text-xs text-foreground/80">Next.js</li>
            <li className="font-mono text-xs text-foreground/80">Tailwind CSS</li>
            <li className="font-mono text-xs text-foreground/80">Vercel</li>
          </ul>
        </div>

        {/* Typography */}
        <div>
          <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Typography
          </h4>
          <ul className="space-y-2">
            <li className="font-mono text-xs text-foreground/80">Moon Walk</li>
            <li className="font-mono text-xs text-foreground/80">Bebas Neue</li>
            <li className="font-mono text-xs text-foreground/80">Montserrat</li>
          </ul>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Navigate
          </h4>
          <ul className="space-y-2">
            <li>
              <a
                href="#services"
                className="font-mono text-xs text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#work"
                className="font-mono text-xs text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                Our Work
              </a>
            </li>
            <li>
              <a
                href="#team"
                className="font-mono text-xs text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                Who We Are
              </a>
            </li>
            <li>
              <Link
                href="/schedule"
                className="font-mono text-xs text-foreground/80 hover:text-accent transition-colors duration-200"
              >
                Schedule
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom copyright */}
      <div
        ref={footerRef}
        className="mt-20 pt-8 border-t border-border/20 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <p className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest">
          © 2026 <ParcelUpWordmark />. All rights reserved.
        </p>
        <p className="font-mono text-[10px] text-muted-foreground">
          Designed with intention. Built with precision.
        </p>
      </div>
    </footer>
  )
}
