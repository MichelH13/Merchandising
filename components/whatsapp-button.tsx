"use client"

import { useState } from "react"
import Link from "next/link"
import { MessageCircle, X } from "lucide-react"

export function WhatsAppButton() {
  const [isTooltipVisible, setIsTooltipVisible] = useState(true)

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isTooltipVisible && (
        <div className="absolute bottom-full right-0 mb-3 bg-card border border-border rounded-lg p-3 shadow-lg animate-in slide-in-from-bottom-2 duration-300 min-w-[200px]">
          <button
            onClick={() => setIsTooltipVisible(false)}
            className="absolute -top-2 -right-2 w-5 h-5 bg-muted rounded-full flex items-center justify-center hover:bg-muted-foreground/20 transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
          <p className="text-sm text-foreground font-medium">Fale conosco pelo WhatsApp!</p>
          <p className="text-xs text-muted-foreground mt-1">Resposta rápida garantida</p>
        </div>
      )}

      <Link
        href="https://wa.me/5511974225724"
        target="_blank"
        className="group flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 rounded-full shadow-lg shadow-green-500/30 transition-all duration-300 hover:scale-110"
      >
        <MessageCircle className="w-7 h-7 text-white" />
        <span className="absolute w-full h-full rounded-full bg-green-500 animate-ping opacity-30" />
      </Link>
    </div>
  )
}
