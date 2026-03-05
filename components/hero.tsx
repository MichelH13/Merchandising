"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ShoppingCart, Eye, ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-red-950/20" />

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-red-500/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-3xl animate-pulse delay-1000" />
        <ShoppingCart className="absolute top-1/3 right-1/4 w-8 h-8 text-red-500/20 animate-bounce" />
        <Eye className="absolute bottom-1/3 left-1/3 w-6 h-6 text-red-500/20 animate-pulse" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div
            className={`flex-1 text-center lg:text-left transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              <span className="text-sm text-red-400">Trade Marketing & Merchandising</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance">
              <span className="text-foreground">O que os olhos </span>
              <span className="text-red-500">não veem</span>
              <span className="text-foreground">, o carrinho </span>
              <span className="text-red-500">não leva.</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Você pode ter o melhor produto do mercado. Mas se ele estiver escondido, revirado ou em falta na
              prateleira... <span className="text-red-400 font-semibold">a venda não acontece.</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="bg-red-600 hover:bg-red-700 text-white text-lg px-8 py-6 group">
                <Link href="https://wa.me/5511974225724" target="_blank">
                  Solicite um Orçamento
                  <ShoppingCart className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-red-500/50 text-red-400 hover:bg-red-500/10 hover:text-red-300 text-lg px-8 py-6 bg-transparent"
              >
                <Link href="#servicos">Conheça Nossos Serviços</Link>
              </Button>
            </div>
          </div>

          <div
            className={`flex-1 relative transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <div className="relative w-full max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 to-red-600/20 rounded-3xl blur-2xl animate-pulse" />
              <div className="relative bg-card/50 backdrop-blur-sm border border-red-500/20 rounded-3xl p-8 shadow-2xl shadow-red-500/10">
                <Image
                  src="/images/imagem-20do-20whatsapp-20de-202025-12-02-20-c3-a0-28s-29-2016.jpg"
                  alt="MH Merchandising Logo"
                  width={400}
                  height={400}
                  className="w-full h-auto rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ArrowDown className="w-6 h-6 text-red-500/50" />
      </div>
    </section>
  )
}
