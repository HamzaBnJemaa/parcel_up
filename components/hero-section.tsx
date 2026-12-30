"use client"

import { useEffect, useRef } from "react"
import { ScrambleTextOnHover } from "@/components/scramble-text"
import { SplitFlapText, SplitFlapMuteToggle, SplitFlapAudioProvider } from "@/components/split-flap-text"
import { AnimatedNoise } from "@/components/animated-noise"
import { BitmapChevron } from "@/components/bitmap-chevron"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const metaRef = useRef<HTMLDivElement>(null)
  const footerBarRef = useRef<HTMLDivElement>(null)
  const scrollLineRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current) return

    const ctx = gsap.context(() => {
      // Subtle staggered entrance for supporting hero elements
      gsap.fromTo(
        ".hero-reveal",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          delay: 0.25,
          ease: "power3.out",
        },
      )

      // Continuous subtle travel line in scroll cue
      if (scrollLineRef.current) {
        gsap.fromTo(
          scrollLineRef.current,
          { yPercent: -100 },
          {
            yPercent: 100,
            duration: 1.8,
            repeat: -1,
            ease: "power1.inOut",
          },
        )
      }

      // Scroll-linked parallax exit
      gsap.to(contentRef.current, {
        y: -100,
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
          y: 20,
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
      className="relative min-h-screen flex flex-col justify-between py-10 md:py-12 pl-6 md:pl-28 pr-6 md:pr-12 overflow-hidden"
    >
      <AnimatedNoise opacity={0.03} />

      {/* Top editorial metadata bar */}
      <div
        ref={metaRef}
        className="hero-reveal relative z-10 flex items-center justify-between border-b border-border/30 pb-5"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          00 / Creative Digital Studio
        </span>
        <div className="flex items-center gap-2.5 pr-14 md:pr-0">
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping bg-accent opacity-60" />
            <span className="relative inline-flex h-1.5 w-1.5 bg-accent" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
            Available for projects
          </span>
        </div>
      </div>

      {/* Main content */}
      <div ref={contentRef} className="relative z-10 flex-1 flex flex-col justify-center py-16 w-full">
        <SplitFlapAudioProvider>
          <div className="relative">
            <SplitFlapText text="PARCELUP" speed={80} />
            <div className="mt-5 hero-reveal">
              <SplitFlapMuteToggle />
            </div>
          </div>
        </SplitFlapAudioProvider>

        <div className="hero-reveal mt-6 flex items-center gap-4">
          <div className="w-10 h-px bg-accent/70" aria-hidden="true" />
          <h2 className="font-[var(--font-bebas)] text-muted-foreground/70 text-[clamp(1.25rem,3vw,2.25rem)] tracking-wider">
            We Are ParcelUp
          </h2>
        </div>

        <p className="hero-reveal mt-10 max-w-md font-mono text-xs md:text-sm text-muted-foreground leading-relaxed">
          ParcelUp is a young, forward-thinking team focused on building modern websites, immersive
          3D experiences, and intuitive UI/UX designs. We create smart applications and are
          currently developing an AI agent to push digital innovation even further.
        </p>

        <div className="hero-reveal mt-14 flex items-center">
          <a
            href="#work"
            className="group relative inline-flex items-center gap-4 border border-foreground/25 px-7 py-4 font-mono text-xs uppercase tracking-[0.25em] text-foreground hover:border-accent hover:text-accent hover:bg-accent/5 transition-all duration-300"
          >
            {/* Corner bracket accent on hover */}
            <span
              className="pointer-events-none absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              aria-hidden="true"
            />
            <ScrambleTextOnHover text="View Projects" as="span" duration={0.6} />
            <BitmapChevron className="transition-transform duration-[400ms] ease-in-out group-hover:rotate-45" />
          </a>
        </div>
      </div>

      {/* Bottom editorial bar & scroll cue */}
      <div
        ref={footerBarRef}
        className="hero-reveal relative z-10 flex items-end justify-between border-t border-border/30 pt-5"
      >
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground/70">
          <span>Web</span>
          <span className="text-accent/50" aria-hidden="true">/</span>
          <span>3D Experiences</span>
          <span className="text-accent/50" aria-hidden="true">/</span>
          <span>AI Agents</span>
          <span className="text-accent/50" aria-hidden="true">/</span>
          <span>UI/UX</span>
        </div>

        <a
          href="#services"
          aria-label="Scroll to services"
          className="group hidden sm:flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground hover:text-accent transition-colors duration-300"
        >
          <span>Scroll</span>
          <span className="relative h-8 w-px overflow-hidden bg-border">
            <span
              ref={scrollLineRef}
              className="absolute inset-x-0 top-0 h-full bg-accent"
            />
          </span>
        </a>
      </div>
    </section>
  )
}
