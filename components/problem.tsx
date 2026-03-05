"use client"

import { useEffect, useRef, useState } from "react"
import { AlertTriangle, TrendingDown, Package, Eye } from "lucide-react"

const problems = [
  {
    icon: Eye,
    title: "Produto Invisível",
    description: "Se o cliente não vê, ele não compra. Produtos mal posicionados são vendas perdidas.",
  },
  {
    icon: Package,
    title: "Ruptura de Estoque",
    description: "Prateleira vazia é dinheiro que escorre pelo ralo. A ruptura é o maior inimigo do PDV.",
  },
  {
    icon: TrendingDown,
    title: "Poluição Visual",
    description: "Gôndolas desorganizadas confundem o shopper e matam a decisão de compra.",
  },
  {
    icon: AlertTriangle,
    title: "Falta de Estratégia",
    description: "Sem inteligência de layout, seu produto disputa espaço em desvantagem.",
  },
]

export function Problem() {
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
    <section ref={sectionRef} id="problema" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-red-950/5 to-background" />

      <div className="container mx-auto px-4 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-red-500 text-sm font-semibold tracking-wider uppercase mb-4 block">O Problema</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            No PDV, a batalha pela atenção dura <span className="text-red-500">segundos</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Nosso trabalho vai muito além de &quot;repor mercadoria&quot;. Nós transformamos a exposição dos seus
            produtos em uma ciência exata.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) => (
            <div
              key={problem.title}
              className={`group relative bg-card/50 backdrop-blur-sm border border-red-500/10 rounded-2xl p-6 hover:border-red-500/30 transition-all duration-500 hover:-translate-y-2 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

              <div className="relative z-10">
                <div className="w-14 h-14 bg-red-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-red-500/20 transition-colors duration-300">
                  <problem.icon className="w-7 h-7 text-red-500" />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">{problem.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{problem.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
