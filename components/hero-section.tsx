"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { ScrambleTextOnHover } from "@/components/scramble-text"
import { SplitFlapText, SplitFlapMuteToggle, SplitFlapAudioProvider } from "@/components/split-flap-text"
import { AnimatedNoise } from "@/components/animated-noise"
import { BitmapChevron } from "@/components/bitmap-chevron"
import { ParcelUpWordmark } from "@/components/parcelup-wordmark"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const quickLinks = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#team", label: "Team" },
  { href: "#contact", label: "Contact" },
]

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const footerBarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-reveal",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          delay: 0.18,
          ease: "power3.out",
        },
      )

      gsap.to(contentRef.current, {
        y: -70,
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      })

      if (footerBarRef.current) {
        gsap.to(footerBarRef.current, {
          opacity: 0,
          y: 14,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "40% top",
            scrub: 1,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative h-screen min-h-[640px] flex flex-col justify-between py-6 md:py-7 pl-6 md:pl-28 pr-6 md:pr-12 overflow-hidden"
    >
      <AnimatedNoise opacity={0.03} />

      {/* Subtle ambient depth spotlight behind centerpiece */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_46%,oklch(0.8_0.15_195_/_0.065),transparent_70%)]"
        aria-hidden="true"
      />

      <SplitFlapAudioProvider>
        {/* Top bar — brand mark, sound toggle, and minimal section nav */}
        <header className="hero-reveal relative z-10 flex items-center justify-between border-b border-border/30 pb-4">
          <div className="flex items-center gap-4">
            <img
              src="/parcelup.png"
              alt="ParcelUp logo"
              className="w-6 h-6 object-contain invert opacity-95"
            />
            <span className="h-3.5 w-px bg-border/60" aria-hidden="true" />
            <SplitFlapMuteToggle className="text-foreground/60 hover:text-accent" />
          </div>

          <nav aria-label="Quick navigation" className="hidden md:flex items-center gap-7">
            {quickLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground hover:text-accent transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </header>

        {/* Main hero composition */}
        <div
          ref={contentRef}
          className="relative z-10 flex-1 flex flex-col justify-center gap-8 md:gap-10 py-4 w-full"
        >
          {/* Centered uniform-height Split-Flap Wordmark with bigger P and U */}
          <div className="w-full flex items-center justify-center overflow-hidden py-2">
            <SplitFlapText text="PARCELUP" speed={75} emphasizedIndices={[0, 6]} />
          </div>

          {/* Balanced two-column lower editorial grid */}
          <div className="hero-reveal border-t border-border/30 pt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            {/* Left column — Identity & crisp readable copy */}
            <div className="lg:col-span-7 space-y-3.5">
              <div className="flex items-center gap-4">
                <span className="w-10 h-px bg-accent" aria-hidden="true" />
                <h2 className="font-[family-name:var(--font-bebas)] text-foreground text-[clamp(1.75rem,3.4vw,2.6rem)] tracking-wider leading-none">
                  We Are <ParcelUpWordmark />
                </h2>
              </div>
              <p className="max-w-lg font-sans text-sm md:text-[15px] text-foreground/75 leading-relaxed">
                <ParcelUpWordmark /> is a young, forward-thinking team focused on building modern
                websites, immersive 3D experiences, and intuitive UI/UX designs. We create smart
                applications and are currently developing an AI agent to push digital innovation
                even further.
              </p>
            </div>

            {/* Right column — Clear visual CTA hierarchy */}
            <div className="lg:col-span-5 flex flex-col lg:items-end gap-4">
              <div className="flex flex-wrap lg:justify-end items-center gap-3.5">
                <a
                  href="#work"
                  className="group relative inline-flex items-center gap-3.5 border border-accent bg-accent/[0.06] px-7 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                >
                  <ScrambleTextOnHover text="View Projects" as="span" duration={0.55} />
                  <BitmapChevron className="w-4 h-4 transition-transform duration-[400ms] ease-in-out group-hover:rotate-45" />
                </a>

                <Link
                  href="/schedule"
                  className="group inline-flex items-center gap-2 border border-border/60 px-6 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.2em] text-foreground/80 hover:border-foreground hover:text-foreground transition-all duration-300"
                >
                  <span>Book a Call</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </SplitFlapAudioProvider>

      {/* Bottom capabilities bar */}
      <div
        ref={footerBarRef}
        className="hero-reveal relative z-10 flex items-center justify-center sm:justify-between border-t border-border/30 pt-4"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-sans text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground">
          <span>Web</span>
          <span className="text-accent/70" aria-hidden="true">/</span>
          <span>3D Experiences</span>
          <span className="text-accent/70" aria-hidden="true">/</span>
          <span>AI Agents</span>
          <span className="text-accent/70" aria-hidden="true">/</span>
          <span>UI/UX</span>
        </div>

        <span className="hidden sm:inline-block font-sans text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground/60">
          Est. 2025
        </span>
      </div>
    </section>
  )
}
