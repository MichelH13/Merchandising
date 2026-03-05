"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { MessageCircle, Instagram, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTA() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="contato" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-red-950/20 to-background" />

      <div className="container mx-auto px-4 relative z-10">
        <div
          className={`max-w-3xl mx-auto text-center transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-red-500 text-sm font-semibold tracking-wider uppercase mb-4 block">
            Vamos Conversar
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Pronto para transformar seu <span className="text-red-500">PDV</span>?
          </h2>
          <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
            Entre em contato conosco e descubra como podemos aumentar suas vendas através de uma execução impecável no
            ponto de venda.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6 group">
              <Link href="https://wa.me/5511974225724" target="_blank">
                <MessageCircle className="mr-2 w-5 h-5" />
                WhatsApp
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-lg px-8 py-6 group"
            >
              <Link
                href="https://www.instagram.com/mh_merchandising?igsh=MWExcWlydDc2Nzdwcw%3D%3D&utm_source=qr"
                target="_blank"
              >
                <Instagram className="mr-2 w-5 h-5" />
                Instagram
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          <p className="text-muted-foreground mt-8">
            <span className="font-semibold text-foreground">+55 11 97422-5724</span> — Atendimento de Segunda a Sexta
          </p>
        </div>
      </div>
    </section>
  )
}
