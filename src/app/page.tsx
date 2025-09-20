"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export default function TerminalPage() {
  const [loadingStates, setLoadingStates] = useState({
    token: false,
    dashboard: false,
    wallet: false,
    admin: false,
  })

  useEffect(() => {
    // Simulate loading states
    const timers = [
      setTimeout(() => setLoadingStates((prev) => ({ ...prev, token: true })), 1000),
      setTimeout(() => setLoadingStates((prev) => ({ ...prev, dashboard: true })), 2000),
      setTimeout(() => setLoadingStates((prev) => ({ ...prev, wallet: true })), 3000),
      setTimeout(() => setLoadingStates((prev) => ({ ...prev, admin: true })), 4000),
    ]

    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8 pt-24 terminal-text">
      {/* Grid pattern background */}
      <div className="fixed inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
            linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
          `,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 max-w-2xl w-full space-y-8 text-center">
        {/* Main Title */}
        <h1 className="text-3xl md:text-5xl font-bold text-primary terminal-glow mb-12 tracking-wider">
        NickPlaysCrypto Gateway
        </h1>

        {/* Status Lines */}
        <div className="space-y-6 text-lg md:text-xl">
          <div className="flex items-center justify-center gap-4">
            <span className="text-white/70">TOKEN // </span>
            <span className="text-primary font-bold">TBA</span>
          </div>

          <div className="flex items-center justify-center gap-4">
            <span className="text-white/70">DASHBOARD // </span>
            <span className={`${loadingStates.dashboard ? "text-primary" : "text-muted-foreground"}`}>
              {loadingStates.dashboard ? "Coming Soon" : <span className="loading-dots">coming Soon</span>}
            </span>
          </div>
          <div className="flex items-center justify-center gap-4">
            <span className="text-white/70">ADMIN CONTROL // </span>
            <span className={`${loadingStates.admin ? "text-primary" : "text-muted-foreground"}`}>
              {loadingStates.admin ? "AUTHORIZED" : <span className="loading-dots">LOADING</span>}
            </span>
          </div>
        </div>

        {/* Recommended Actions */}
        <div className="space-y-6 mt-16">
          <div className="flex items-center justify-center gap-4">
            <span className="text-white/70">RECOMMENDED ACTION // </span>
            <a
              href="https://x.com/NickPlaysCrypto"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors underline"
            >
              NickPlaysCrypto ON X
            </a>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-16">
          <Button
            variant="outline"
            className="bg-transparent border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 px-8 py-3 text-lg font-mono tracking-wider"
          >
            Token TBA{/* ↗*/}
          </Button>
          <Button
            variant="outline"
            className="bg-transparent border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 px-8 py-3 text-lg font-mono tracking-wider"
          >
            Gateway ↗
          </Button>
        </div>

        {/* Bottom Signature */}
        <div className="mt-20 pt-8 border-t border-border">
          <div className="text-primary text-2xl font-bold mb-4 terminal-glow" style={{ fontFamily: "serif" }}>
           NickPlaysCrypto
          </div>
          {/*<div className="text-muted-foreground text-sm">© ECHO/runner labs</div>*/}
        </div>
      </div>
    </div>
  )
}
