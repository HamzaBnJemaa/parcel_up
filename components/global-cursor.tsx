"use client"

import { useRef, useEffect, useState } from "react"
import gsap from "gsap"
import { BITMAP_CHEVRON_PATH } from "@/components/bitmap-chevron"

export function GlobalCursor() {
  const pointerRef = useRef<HTMLDivElement>(null)
  const isVisibleRef = useRef(false)
  const isHoveringRef = useRef(false)
  const [isEnabled, setIsEnabled] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isPressed, setIsPressed] = useState(false)
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false)

  useEffect(() => {
    if (typeof window === "undefined") return
    const mediaQuery = window.matchMedia("(pointer: fine)")
    const updateEnabled = () => setIsEnabled(mediaQuery.matches)
    updateEnabled()
    mediaQuery.addEventListener("change", updateEnabled)
    return () => mediaQuery.removeEventListener("change", updateEnabled)
  }, [])

  useEffect(() => {
    if (!isEnabled || !pointerRef.current) return

    const pointer = pointerRef.current
    const interactiveSelector =
      'a, button, [role="button"], input, textarea, select, label, [tabindex]:not([tabindex="-1"])'

    const handleMouseMove = (e: MouseEvent) => {
      gsap.set(pointer, { x: e.clientX, y: e.clientY })

      if (!isVisibleRef.current) {
        isVisibleRef.current = true
        setIsVisible(true)
      }

      const hovering = Boolean((e.target as HTMLElement | null)?.closest(interactiveSelector))
      if (hovering !== isHoveringRef.current) {
        isHoveringRef.current = hovering
        setIsHoveringInteractive(hovering)
      }
    }

    const handleMouseDown = () => setIsPressed(true)
    const handleMouseUp = () => setIsPressed(false)

    const handleMouseLeave = () => {
      isVisibleRef.current = false
      setIsVisible(false)
    }

    const handleMouseEnter = () => {
      isVisibleRef.current = true
      setIsVisible(true)
    }

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    window.addEventListener("mousedown", handleMouseDown)
    window.addEventListener("mouseup", handleMouseUp)
    document.addEventListener("mouseleave", handleMouseLeave)
    document.addEventListener("mouseenter", handleMouseEnter)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mousedown", handleMouseDown)
      window.removeEventListener("mouseup", handleMouseUp)
      document.removeEventListener("mouseleave", handleMouseLeave)
      document.removeEventListener("mouseenter", handleMouseEnter)
    }
  }, [isEnabled])

  if (!isEnabled) return null

  const pointerScale = isPressed ? 0.86 : isHoveringInteractive ? 1.1 : 1

  return (
    <div
      ref={pointerRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[9999] text-accent transition-opacity duration-150 will-change-transform"
      style={{ opacity: isVisible ? 1 : 0 }}
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 27 27"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block origin-[4px_4px] transition-transform duration-150"
        style={{
          transform: `translate(-4px, -4px) scale(${pointerScale})`,
        }}
      >
        <g transform="translate(27 0) scale(-1 1)">
          <path
            d={BITMAP_CHEVRON_PATH}
            fill="currentColor"
            stroke="var(--background)"
            strokeWidth="1.5"
            strokeLinejoin="miter"
            paintOrder="stroke"
          />
        </g>
      </svg>
    </div>
  )
}
