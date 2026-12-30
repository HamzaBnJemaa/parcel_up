"use client"

import { useRef, useEffect, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Check } from "lucide-react"
import { ScrambleTextOnHover } from "@/components/scramble-text"
import { BitmapChevron } from "@/components/bitmap-chevron"

gsap.registerPlugin(ScrollTrigger)

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const formPanelRef = useRef<HTMLDivElement>(null)

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  useEffect(() => {
    if (!sectionRef.current || !headerRef.current || !formPanelRef.current) return

    const ctx = gsap.context(() => {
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

      gsap.fromTo(
        formPanelRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: formPanelRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    await new Promise((resolve) => setTimeout(resolve, 800))

    setFormData({ name: "", email: "", message: "" })
    setIsSubmitting(false)
    setIsSubmitted(true)

    setTimeout(() => {
      setIsSubmitted(false)
    }, 5000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-32 pl-6 md:pl-28 pr-6 md:pr-12"
    >
      {/* Section header */}
      <div
        ref={headerRef}
        className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
      >
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
            05 / Contact
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-moon-walk)] text-5xl md:text-7xl tracking-tight">
            GET IN TOUCH
          </h2>
        </div>
        <p className="max-w-xs font-mono text-xs text-muted-foreground md:text-right leading-relaxed">
          Ready to bring your vision to life? Let&apos;s create something extraordinary together.
        </p>
      </div>

      {/* Editorial message form panel */}
      <div
        ref={formPanelRef}
        className="relative max-w-4xl mx-auto bg-card border border-border/50 p-8 md:p-12"
      >
        {/* Corner accent brackets matching WorkCard */}
        <div className="absolute top-0 right-0 w-10 h-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-full h-px bg-accent/70" />
          <div className="absolute top-0 right-0 w-px h-full bg-accent/70" />
        </div>

        <div className="flex items-baseline justify-between mb-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            Direct Inquiry
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground/40">
            Form 05
          </span>
        </div>

        <h3 className="font-[var(--font-bebas)] text-4xl md:text-5xl tracking-tight">
          SEND MESSAGE
        </h3>
        <div className="w-12 h-px bg-accent/60 mt-4 mb-6" />
        <p className="font-mono text-xs text-muted-foreground leading-relaxed mb-10 max-w-lg">
          Tell us about your project, your vision, or just say hello. We&apos;re excited to hear
          from you and discuss how we can work together.
        </p>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="group">
              <label
                htmlFor="contact-section-name"
                className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground group-focus-within:text-accent transition-colors duration-200 block mb-3"
              >
                Your Name
              </label>
              <input
                type="text"
                id="contact-section-name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-0 py-3 bg-transparent border-0 border-b border-border focus:border-accent focus:outline-none rounded-none font-mono text-xs text-foreground placeholder:text-muted-foreground/40 transition-colors duration-300"
                placeholder="John Doe"
              />
            </div>

            <div className="group">
              <label
                htmlFor="contact-section-email"
                className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground group-focus-within:text-accent transition-colors duration-200 block mb-3"
              >
                Email Address
              </label>
              <input
                type="email"
                id="contact-section-email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-0 py-3 bg-transparent border-0 border-b border-border focus:border-accent focus:outline-none rounded-none font-mono text-xs text-foreground placeholder:text-muted-foreground/40 transition-colors duration-300"
                placeholder="john@example.com"
              />
            </div>
          </div>

          <div className="group">
            <label
              htmlFor="contact-section-message"
              className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground group-focus-within:text-accent transition-colors duration-200 block mb-3"
            >
              Your Message
            </label>
            <textarea
              id="contact-section-message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              rows={5}
              className="w-full px-0 py-3 bg-transparent border-0 border-b border-border focus:border-accent focus:outline-none rounded-none font-mono text-xs text-foreground placeholder:text-muted-foreground/40 resize-none transition-colors duration-300 leading-relaxed"
              placeholder="Tell us about your project..."
            />
          </div>

          {/* Submit & status */}
          <div className="pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="group inline-flex items-center justify-center gap-3 border border-accent bg-transparent px-8 py-4 font-mono text-xs uppercase tracking-[0.3em] text-accent hover:bg-accent hover:text-accent-foreground transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ScrambleTextOnHover
                text={isSubmitting ? "Sending..." : "Send Message"}
                as="span"
                duration={0.5}
              />
              <BitmapChevron className="w-4 h-4 transition-transform duration-[400ms] ease-in-out group-hover:rotate-45" />
            </button>

            {isSubmitted ? (
              <div
                role="status"
                className="inline-flex items-center gap-2 border border-accent/40 bg-accent/5 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-accent"
              >
                <Check className="w-3.5 h-3.5 flex-shrink-0" />
                Message sent successfully
              </div>
            ) : (
              <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                <span>Replies within 24 hours</span>
              </div>
            )}
          </div>
        </form>

        {/* Signature notched corner matching ServiceCard */}
        <div className="absolute bottom-0 right-0 w-6 h-6 overflow-hidden pointer-events-none">
          <div className="absolute bottom-0 right-0 w-8 h-8 bg-background rotate-45 translate-x-4 translate-y-4 border-t border-l border-border/30" />
        </div>
      </div>
    </section>
  )
}
