"use client";

import { MapPin, Phone } from "lucide-react";

const quickLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Sobre la clínica", href: "#sobre" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Ubicación", href: "#ubicacion" },
  { label: "Contacto", href: "#contacto" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#111827] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#6F82F6] to-[#3F5BFF] flex items-center justify-center shadow-lg">
                <ToothIcon />
              </div>
              <div>
                <p className="text-[13px] font-700 text-[#AEB8FF] uppercase tracking-wide leading-tight">
                  Odontología Integral
                </p>
                <p className="text-[11px] text-white/50 font-400">Dra. Mariana Brum</p>
              </div>
            </div>
            <p className="text-white/60 text-[14px] leading-relaxed max-w-sm mb-6">
              Atención odontológica integral, cercana y profesional. Un espacio donde tu bienestar y comodidad son lo más importante.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              <a
                href="https://www.instagram.com/dra.marianabrum"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/8 hover:bg-[#6F82F6]/30 flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon size={18} color="white" />
              </a>
              <a
                href="https://wa.me/5491100000000"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-white/8 hover:bg-[#6F82F6]/30 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-[14px] font-800 text-white mb-5 uppercase tracking-wide">
              Navegación
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-[14px] text-white/55 hover:text-[#AEB8FF] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-[14px] font-800 text-white mb-5 uppercase tracking-wide">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={14} stroke="#AEB8FF" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-[13px] text-white/55 mb-0.5">Dirección</p>
                  <p className="text-[14px] text-white/80 font-500">Fco. Joaquín Muñoz 3342</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone size={14} stroke="#AEB8FF" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-[13px] text-white/55 mb-0.5">WhatsApp</p>
                  <a
                    href="https://wa.me/5491100000000"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] text-white/80 font-500 hover:text-[#AEB8FF] transition-colors"
                  >
                    +54 9 11 0000-0000
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/8 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <InstagramIcon size={14} color="#AEB8FF" />
                </div>
                <div>
                  <p className="text-[13px] text-white/55 mb-0.5">Instagram</p>
                  <a
                    href="https://www.instagram.com/dra.marianabrum"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] text-white/80 font-500 hover:text-[#AEB8FF] transition-colors"
                  >
                    @Dra.marianabrum
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-white/35 text-center sm:text-left">
            © {new Date().getFullYear()} Odontología Integral Dra. Mariana Brum · Todos los derechos reservados
          </p>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-[#6F82F6]" />
            <p className="text-[12px] text-white/35">Hecho con cuidado</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function InstagramIcon({ size = 18, color = "white" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill={color} stroke="none" />
    </svg>
  );
}

function ToothIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C8.5 2 6 4.5 6 7c0 1.5.5 3 1 4.5L8 19c.3 1.2 1.2 2 2.5 2 1 0 1.5-.5 1.5-1.5V17h0v1.5c0 1 .5 1.5 1.5 1.5C14.8 21 15.7 20.2 16 19l1-7.5c.5-1.5 1-3 1-4.5C18 4.5 15.5 2 12 2z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.556 4.115 1.529 5.842L0 24l6.335-1.51A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.812 9.812 0 01-5.003-1.368l-.36-.214-3.733.89.927-3.638-.234-.374A9.796 9.796 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
    </svg>
  );
}