import { Facebook, Instagram, Music, MapPin, Mail } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="bg-purpleDark text-white">
      <div className="h-1.5 w-full bg-gradient-to-r from-yellowDeep via-orangeMain to-purpleMain" />

      <div className="px-6 py-12 md:py-16">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-10 text-center md:text-left divide-y divide-white/10 md:divide-y-0">
          <div className="flex flex-col md:w-1/3 items-center md:items-start pb-8 md:pb-0">
            <Image
              src="/assets/images/logos/logo_v2.svg"
              alt="Logo Lattia"
              width={128}
              height={60}
              className="mb-4 w-24 md:w-32 h-auto"
            />
            <p className="text-sm leading-snug text-white/85">Lattia con ❤️ desde 1997.</p>
          </div>

          <div className="md:w-1/3 pt-8 md:pt-0 pb-8 md:pb-0">
            <h4 className="flex items-center justify-center gap-2 text-lg font-semibold mb-3 md:justify-start">
              <MapPin className="w-4 h-4 text-yellowDeep" aria-hidden="true" />
              Ubicaciones
            </h4>
            <p className="text-sm text-white/85">Quito: Hoppe Norton y Rother. Esquina.</p>
            <p className="text-sm text-white/85">Sangolquí: Subsuelo 1 del River Mall</p>
          </div>

          <div className="md:w-1/3 pt-8 md:pt-0">
            <h4 className="flex items-center justify-center gap-2 text-lg font-semibold mb-3 md:justify-start">
              <Mail className="w-4 h-4 text-yellowDeep" aria-hidden="true" />
              Contáctanos
            </h4>
            <p className="text-sm text-white/85">
              Correo: <a href="mailto:hola@heladerialattia.ec" className="underline decoration-white/40 hover:decoration-white">hola@heladerialattia.ec</a>
            </p>
            <div className="flex justify-center gap-2 mt-4 md:justify-start">
              <a
                href="https://www.facebook.com/heladoslattia.ec"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-orangeMain transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/heladoslattia.ec"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-orangeMain transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.tiktok.com/@heladoslattia.ec"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-orangeMain transition-colors"
              >
                <Music className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/70">
          <Link href="/rifa" className="underline hover:text-white">
            Bases legales: Rifa de Aniversario 2026
          </Link>
          <p className="mt-2">© 2025 Heladería Lattia. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
