"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Sobre la clínica", href: "#sobre" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "Ubicación", href: "#ubicacion" },
  { label: "Contacto", href: "#contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-[#AEB8FF]/20"
          : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("#inicio")}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#6F82F6] to-[#3F5BFF] flex items-center justify-center shadow-md group-hover:shadow-[#6F82F6]/30 transition-shadow">
              <ToothIcon />
            </div>
            <div className="hidden sm:block">
              <p className="text-[13px] font-600 text-[#6F82F6] leading-tight tracking-wide uppercase">
                Odontología Integral
              </p>
              <p className="text-[11px] text-[#4B5563] font-500 leading-tight">
                Dra. Mariana Brum
              </p>
            </div>
          </button>

          {/* Nav desktop */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="text-[14px] font-600 text-[#4B5563] hover:text-[#6F82F6] transition-colors duration-200 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* CTA + burger */}
          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/5491100000000?text=Hola!%20Quisiera%20agendar%20una%20consulta"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#6F82F6] to-[#3F5BFF] text-white text-[14px] font-700 shadow-md hover:shadow-[#6F82F6]/40 hover:scale-105 transition-all duration-200"
            >
              Agendá tu consulta
            </a>

            <button
              className="lg:hidden p-2 rounded-xl text-[#4B5563] hover:bg-[#F3F4F6] transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menú"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        } bg-white border-t border-[#F3F4F6]`}
      >
        <div className="px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-left px-4 py-3 rounded-xl text-[15px] font-600 text-[#4B5563] hover:text-[#6F82F6] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <a
            href="https://wa.me/5491100000000?text=Hola!%20Quisiera%20agendar%20una%20consulta"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#6F82F6] to-[#3F5BFF] text-white text-[15px] font-700 text-center"
          >
            Agendá tu consulta
          </a>
        </div>
      </div>
    </header>
  );
}

function ToothIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="white"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2C8.5 2 6 4.5 6 7c0 1.5.5 3 1 4.5L8 19c.3 1.2 1.2 2 2.5 2 1 0 1.5-.5 1.5-1.5V17h0v1.5c0 1 .5 1.5 1.5 1.5C14.8 21 15.7 20.2 16 19l1-7.5c.5-1.5 1-3 1-4.5C18 4.5 15.5 2 12 2z" />
    </svg>
  );
}