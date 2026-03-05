"use client"

import { useEffect, useRef, useState } from "react"
import { Layout, Target, RefreshCw, BarChart3, CheckCircle2 } from "lucide-react"

const services = [
  {
    icon: Layout,
    title: "Inteligência de Layout",
    description: "Posicionamento estratégico que guia o olhar do shopper para os produtos certos.",
    features: ["Planogramas otimizados", "Pontos quentes mapeados", "Cross merchandising"],
  },
  {
    icon: Target,
    title: "Visibilidade Máxima",
    description: "Seu produto sempre em destaque, no lugar certo, na hora certa.",
    features: ["Frentes alinhadas", "Precificação visível", "Material de PDV"],
  },
  {
    icon: RefreshCw,
    title: "Abastecimento Contínuo",
    description: "Eliminamos a ruptura com processos de reposição eficientes.",
    features: ["FIFO garantido", "Validade controlada", "Estoque monitorado"],
  },
  {
    icon: BarChart3,
    title: "Relatórios & Insights",
    description: "Dados em tempo real para tomada de decisão estratégica.",
    features: ["Fotos de execução", "KPIs de performance", "Análise competitiva"],
  },
]

export function Services() {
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
    <section ref={sectionRef} id="servicos" className="py-24 relative">
      <div className="container mx-auto px-4">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-red-500 text-sm font-semibold tracking-wider uppercase mb-4 block">
            Nossos Serviços
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance">
            Transformamos gôndolas em <span className="text-red-500">vitrines de conversão</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            Nós aplicamos inteligência de layout para maximizar suas vendas no ponto de venda.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group relative bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-8 hover:border-red-500/30 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />

              <div className="relative z-10">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-red-500/20 transition-colors duration-300">
                    <service.icon className="w-8 h-8 text-red-500" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold mb-2 text-foreground">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  </div>
                </div>

                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
