"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { href: "#inicio", label: "Início" },
    { href: "#problema", label: "O Problema" },
    { href: "#servicos", label: "Serviços" },
    { href: "#beneficios", label: "Benefícios" },
    { href: "#contato", label: "Contato" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-lg shadow-red-500/10" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="relative z-10">
          <Image
            src="/images/imagem-20do-20whatsapp-20de-202025-12-02-20-c3-a0-28s-29-2016.jpg"
            alt="MH Merchandising"
            width={120}
            height={60}
            className="h-12 w-auto"
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-red-500 transition-colors duration-300 text-sm font-medium relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link
            href="https://www.instagram.com/mh_merchandising?igsh=MWExcWlydDc2Nzdwcw%3D%3D&utm_source=qr"
            target="_blank"
            className="text-muted-foreground hover:text-red-500 transition-colors duration-300"
          >
            <Instagram className="w-5 h-5" />
          </Link>
          <Button asChild className="bg-red-600 hover:bg-red-700 text-white border-0">
            <Link href="https://wa.me/5511974225724" target="_blank">
              Fale Conosco
            </Link>
          </Button>
        </div>

        <button className="md:hidden text-foreground z-10" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 bg-background/98 backdrop-blur-lg transition-all duration-500 ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <nav className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="text-2xl font-medium text-foreground hover:text-red-500 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {link.label}
            </Link>
          ))}
          <Button asChild className="bg-red-600 hover:bg-red-700 text-white mt-4">
            <Link href="https://wa.me/5511974225724" target="_blank">
              Fale Conosco
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  )
}
