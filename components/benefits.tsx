"use client"

import { useEffect, useRef, useState } from "react"
import { Check } from "lucide-react"

const benefits = [
  "Guiar o olhar do shopper para os produtos estratégicos",
  "Eliminar a poluição visual que confunde a decisão de compra",
  "Garantir a disponibilidade constante, evitando a temida ruptura",
  "Aumentar o ticket médio com cross merchandising inteligente",
  "Reduzir perdas com controle de validade e FIFO",
  "Fortalecer a presença da marca no ponto de venda",
]

export function Benefits() {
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
    <section ref={sectionRef} id="beneficios" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-red-950/10 to-background" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <span className="text-red-500 text-sm font-semibold tracking-wider uppercase mb-4 block">
              Por que nos escolher
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
              Seu produto merece <span className="text-red-500">destaque</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Não deixe seu faturamento se perder na bagunça. Nós entregamos visibilidade e resultados mensuráveis para
              sua marca.
            </p>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-red-500/10 to-transparent rounded-3xl blur-2xl" />
              <blockquote className="relative bg-card/50 backdrop-blur-sm border border-red-500/20 rounded-2xl p-6">
                <p className="text-xl font-medium text-foreground italic mb-4">
                  &quot;Seu produto merece destaque. Nós entregamos visibilidade.&quot;
                </p>
                <cite className="text-red-500 font-semibold not-italic">— MH Merchandising</cite>
              </blockquote>
            </div>
          </div>

          <div
            className={`transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit}
                  className={`flex items-start gap-4 bg-card/30 backdrop-blur-sm border border-border rounded-xl p-4 hover:border-red-500/30 transition-all duration-300 hover:-translate-y-1 ${
                    isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
                  }`}
                  style={{ transitionDelay: `${(index + 2) * 100}ms` }}
                >
                  <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-foreground font-medium">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
