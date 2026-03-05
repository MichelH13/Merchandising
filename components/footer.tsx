import Image from "next/image"
import Link from "next/link"
import { Instagram, MessageCircle, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card/50 border-t border-border py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className="flex flex-col items-center md:items-start">
            <Image
              src="/images/imagem-20do-20whatsapp-20de-202025-12-02-20-c3-a0-28s-29-2016.jpg"
              alt="MH Merchandising"
              width={140}
              height={70}
              className="h-16 w-auto mb-4"
            />
            <p className="text-muted-foreground text-sm text-center md:text-left">
              Transformando PDVs em máquinas de vendas.
            </p>
          </div>

          <div className="flex flex-col items-center">
            <h4 className="font-semibold text-foreground mb-4">Links Rápidos</h4>
            <nav className="flex flex-col items-center gap-2">
              <Link href="#inicio" className="text-muted-foreground hover:text-red-500 transition-colors">
                Início
              </Link>
              <Link href="#servicos" className="text-muted-foreground hover:text-red-500 transition-colors">
                Serviços
              </Link>
              <Link href="#contato" className="text-muted-foreground hover:text-red-500 transition-colors">
                Contato
              </Link>
            </nav>
          </div>

          <div className="flex flex-col items-center md:items-end">
            <h4 className="font-semibold text-foreground mb-4">Redes Sociais</h4>
            <div className="flex gap-4">
              <Link
                href="https://www.instagram.com/mh_merchandising?igsh=MWExcWlydDc2Nzdwcw%3D%3D&utm_source=qr"
                target="_blank"
                className="w-10 h-10 bg-red-500/10 rounded-full flex items-center justify-center hover:bg-red-500/20 transition-colors"
              >
                <Instagram className="w-5 h-5 text-red-500" />
              </Link>
              <Link
                href="https://wa.me/5511974225724"
                target="_blank"
                className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center hover:bg-green-500/20 transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-green-500" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">© 2025 MH Merchandising. Todos os direitos reservados.</p>
          <p className="text-muted-foreground text-xs mt-2 flex items-center justify-center gap-1">
            <MapPin className="w-3 h-3" />
            São Paulo, SP - Brasil
          </p>
        </div>
      </div>
    </footer>
  )
}
