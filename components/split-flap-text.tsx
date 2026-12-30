"use client"

import type React from "react"
import { motion } from "framer-motion"
import { useEffect, useState, useCallback, useRef, createContext, useContext, useMemo } from "react"
import { Volume2, VolumeX } from "lucide-react"

interface AudioContextType {
  isMuted: boolean
  toggleMute: () => void
  playClick: () => void
}

const SplitFlapAudioContext = createContext<AudioContextType | null>(null)

function useSplitFlapAudio() {
  return useContext(SplitFlapAudioContext)
}

export function SplitFlapAudioProvider({ children }: { children: React.ReactNode }) {
  const [isMuted, setIsMuted] = useState(true)
  const audioCtxRef = useRef<AudioContext | null>(null)

  const getAudioContext = useCallback(() => {
    if (typeof window === "undefined") return null
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        audioCtxRef.current = new AudioCtx()
      }
    }
    return audioCtxRef.current
  }, [])

  const triggerHaptic = useCallback(() => {
    if (isMuted) return
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(10)
      } catch {
        // Vibration not supported
      }
    }
  }, [isMuted])

  const playClick = useCallback(() => {
    if (isMuted) return

    triggerHaptic()

    try {
      const ctx = getAudioContext()
      if (!ctx) return

      if (ctx.state === "suspended") {
        ctx.resume()
      }

      const oscillator = ctx.createOscillator()
      const gainNode = ctx.createGain()
      const filter = ctx.createBiquadFilter()
      const lowpass = ctx.createBiquadFilter()

      oscillator.type = "square"
      oscillator.frequency.setValueAtTime(800 + Math.random() * 400, ctx.currentTime)
      oscillator.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.015)

      filter.type = "bandpass"
      filter.frequency.setValueAtTime(1200, ctx.currentTime)
      filter.Q.value = 0.8

      lowpass.type = "lowpass"
      lowpass.frequency.value = 2500
      lowpass.Q.value = 0.5

      gainNode.gain.setValueAtTime(0.05, ctx.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.02)

      oscillator.connect(filter)
      filter.connect(gainNode)
      gainNode.connect(lowpass)
      lowpass.connect(ctx.destination)

      oscillator.start(ctx.currentTime)
      oscillator.stop(ctx.currentTime + 0.02)
    } catch {
      // Audio not supported
    }
  }, [isMuted, getAudioContext, triggerHaptic])

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => !prev)
    if (isMuted) {
      try {
        const ctx = getAudioContext()
        if (ctx && ctx.state === "suspended") {
          ctx.resume()
        }
      } catch {
        // Audio not supported
      }
    }
  }, [isMuted, getAudioContext])

  const value = useMemo(() => ({ isMuted, toggleMute, playClick }), [isMuted, toggleMute, playClick])

  return <SplitFlapAudioContext.Provider value={value}>{children}</SplitFlapAudioContext.Provider>
}

export function SplitFlapMuteToggle({ className = "" }: { className?: string }) {
  const audio = useSplitFlapAudio()
  if (!audio) return null

  return (
    <button
      onClick={audio.toggleMute}
      className={`inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors duration-200 ${className}`}
      aria-label={audio.isMuted ? "Unmute sound effects" : "Mute sound effects"}
    >
      {audio.isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      <span>{audio.isMuted ? "Sound Off" : "Sound On"}</span>
    </button>
  )
}

interface SplitFlapTextProps {
  text: string
  className?: string
  speed?: number
  emphasizedIndices?: number[]
}

const CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789".split("")

function SplitFlapTextInner({
  text,
  className = "",
  speed = 50,
  emphasizedIndices = [],
}: SplitFlapTextProps) {
  const chars = useMemo(() => text.split(""), [text])
  const [hasInitialized, setHasInitialized] = useState(false)
  const audio = useSplitFlapAudio()

  useEffect(() => {
    const timer = setTimeout(() => {
      setHasInitialized(true)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className={`inline-flex gap-[0.08em] items-center cursor-pointer select-none ${className}`}
      aria-label={text}
      style={{ perspective: "1000px" }}
    >
      {chars.map((char, index) => (
        <SplitFlapChar
          key={index}
          char={char.toUpperCase()}
          index={index}
          skipEntrance={hasInitialized}
          speed={speed}
          isEmphasized={emphasizedIndices.includes(index)}
          playClick={audio?.playClick}
        />
      ))}
    </div>
  )
}

export function SplitFlapText(props: SplitFlapTextProps) {
  return <SplitFlapTextInner {...props} />
}

interface SplitFlapCharProps {
  char: string
  index: number
  skipEntrance: boolean
  speed: number
  isEmphasized?: boolean
  playClick?: () => void
}

function SplitFlapChar({
  char,
  index,
  skipEntrance,
  speed,
  isEmphasized = false,
  playClick,
}: SplitFlapCharProps) {
  const displayChar = CHARSET.includes(char) ? char : " "
  const isSpace = char === " "
  const [currentChar, setCurrentChar] = useState(skipEntrance ? displayChar : " ")
  const [prevChar, setPrevChar] = useState(skipEntrance ? displayChar : " ")
  const [flipTick, setFlipTick] = useState(0)
  const [hoverTrigger, setHoverTrigger] = useState(0)
  const [isSettled, setIsSettled] = useState(skipEntrance)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const currentCharRef = useRef(currentChar)
  currentCharRef.current = currentChar

  const tileDelay = 0.09 * index

  const bgColor = isSettled ? "hsl(0, 0%, 0%)" : "rgba(38, 247, 253, 0.2)"
  const textColor = isSettled ? "#ffffff" : "#26f7fd"

  const runFlip = useCallback(
    (isHover: boolean) => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)

      if (isSpace) {
        setCurrentChar(" ")
        setPrevChar(" ")
        setIsSettled(true)
        return
      }

      const flipSpeed = isHover ? Math.max(38, speed * 0.65) : speed
      const baseFlips = isHover ? 5 : 7
      const settleThreshold = isHover ? baseFlips : baseFlips + index * 2
      const startDelay = isHover ? 0 : tileDelay * 650

      setIsSettled(false)
      let flipIndex = 0

      timeoutRef.current = setTimeout(() => {
        intervalRef.current = setInterval(() => {
          if (flipIndex >= settleThreshold) {
            if (intervalRef.current) clearInterval(intervalRef.current)
            setPrevChar(currentCharRef.current)
            setCurrentChar(displayChar)
            setFlipTick((t) => t + 1)
            setIsSettled(true)
            if (playClick) playClick()
            return
          }

          const nextChar = CHARSET[Math.floor(Math.random() * CHARSET.length)]
          setPrevChar(currentCharRef.current)
          setCurrentChar(nextChar)
          setFlipTick((t) => t + 1)
          if (flipIndex % 2 === 0 && playClick) playClick()
          flipIndex++
        }, flipSpeed)
      }, startDelay)
    },
    [displayChar, isSpace, index, speed, tileDelay, playClick],
  )

  // Initial mount entrance animation
  useEffect(() => {
    runFlip(false)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayChar])

  // Individual tile hover flip
  useEffect(() => {
    if (hoverTrigger === 0) return
    runFlip(true)
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hoverTrigger])

  const handleMouseEnter = () => {
    if (isSettled) {
      setHoverTrigger((n) => n + 1)
    }
  }

  if (isSpace) {
    return (
      <div
        style={{
          width: "0.3em",
          fontSize: "clamp(4rem, 15vw, 14rem)",
        }}
      />
    )
  }

  const flapDuration = isSettled ? 0.16 : Math.max(0.06, speed / 1000)
  const glyphScale = isEmphasized ? 1.18 : 1
  const glyphStyle: React.CSSProperties = {
    color: textColor,
    fontSize: isEmphasized ? `${glyphScale}em` : "1em",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: isSettled && flipTick > 0 ? [1.03, 1] : 1,
      }}
      transition={{
        opacity: { delay: tileDelay, duration: 0.35, ease: [0.16, 1, 0.3, 1] },
        y: { delay: tileDelay, duration: 0.4, ease: [0.16, 1, 0.3, 1] },
        scale: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
      }}
      onMouseEnter={handleMouseEnter}
      className="relative overflow-hidden flex items-center justify-center font-[family-name:var(--font-bebas)]"
      style={{
        fontSize: "clamp(3.6rem, 13.5vw, 13rem)",
        width: "0.7em",
        height: "1.12em",
        backgroundColor: bgColor,
        transformStyle: "preserve-3d",
        transition: "background-color 0.2s ease",
      }}
    >
      {/* Static upper half — incoming character */}
      <div className="absolute inset-x-0 top-0 bottom-1/2 flex items-end justify-center overflow-hidden">
        <span
          className="block translate-y-[0.5em] leading-none transition-colors duration-150"
          style={glyphStyle}
        >
          {currentChar}
        </span>
      </div>

      {/* Static lower half — outgoing character while falling flap reveals incoming */}
      <div className="absolute inset-x-0 top-1/2 bottom-0 flex items-start justify-center overflow-hidden">
        <span
          className="block -translate-y-[0.5em] leading-none transition-colors duration-150"
          style={glyphStyle}
        >
          {isSettled ? currentChar : prevChar}
        </span>
      </div>

      {/* Falling upper flap (previous character folds down) */}
      <motion.div
        key={`top-${flipTick}`}
        initial={{ rotateX: 0 }}
        animate={{ rotateX: -90 }}
        transition={{
          duration: flapDuration * 0.55,
          ease: [0.55, 0.055, 0.675, 0.19],
        }}
        className="absolute inset-x-0 top-0 bottom-1/2 origin-bottom overflow-hidden z-[4]"
        style={{
          backgroundColor: bgColor,
          transformStyle: "preserve-3d",
          backfaceVisibility: "hidden",
        }}
      >
        <div className="flex h-full items-end justify-center">
          <span
            className="block translate-y-[0.5em] leading-none"
            style={{ color: textColor, fontSize: glyphStyle.fontSize }}
          >
            {prevChar}
          </span>
        </div>
      </motion.div>

      {/* Unfolding lower flap (incoming character swings down) */}
      <motion.div
        key={`bottom-${flipTick}`}
        initial={{ rotateX: 90 }}
        animate={{ rotateX: 0 }}
        transition={{
          delay: flapDuration * 0.45,
          duration: flapDuration * 0.65,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-x-0 top-1/2 bottom-0 origin-top overflow-hidden z-[5]"
        style={{
          backgroundColor: bgColor,
          transformStyle: "preserve-3d",
          backfaceVisibility: "hidden",
        }}
      >
        <div className="flex h-full items-start justify-center">
          <span
            className="block -translate-y-[0.5em] leading-none"
            style={{ color: textColor, fontSize: glyphStyle.fontSize }}
          >
            {currentChar}
          </span>
        </div>
      </motion.div>

      {/* Subtle original center seam */}
      <div className="absolute inset-x-0 top-1/2 h-[1px] bg-black/25 pointer-events-none z-10" />
    </motion.div>
  )
}
