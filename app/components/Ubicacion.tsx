"use client";

import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { MapPin, Clock, Phone, Navigation } from "lucide-react";

export default function Ubicacion() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="ubicacion" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#AEB8FF]/20 text-[#6F82F6] text-[13px] font-700 tracking-wide uppercase mb-4">
            Visitanos
          </span>
          <h2 className="text-4xl sm:text-5xl font-900 text-[#111827] mb-4">
            ¿Dónde estamos?
          </h2>
          <p className="text-[#4B5563] text-lg max-w-lg mx-auto">
            Te esperamos en nuestro consultorio, un espacio diseñado para tu comodidad y bienestar.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Map visual */}
          <MapVisual />

          {/* Info panel */}
          <InfoPanel />
        </div>
      </div>
    </section>
  );
}

function MapVisual() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#AEB8FF]/20 to-[#FFF3D8] transition-all duration-700 min-h-[340px] ${
        isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
      }`}
    >
      {/* Map grid lines decoration */}
      <div className="absolute inset-0 opacity-20">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#6F82F6" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Street blocks */}
      <div className="absolute inset-8 flex items-center justify-center">
        <div className="relative w-full max-w-sm">
          {/* Horizontal streets */}
          <div className="absolute top-[35%] left-0 right-0 h-8 bg-white/60 rounded-sm" />
          <div className="absolute top-[65%] left-0 right-0 h-5 bg-white/40 rounded-sm" />
          {/* Vertical streets */}
          <div className="absolute top-0 bottom-0 left-[45%] w-8 bg-white/60 rounded-sm" />
          <div className="absolute top-0 bottom-0 left-[25%] w-4 bg-white/40 rounded-sm" />

          {/* Blocks */}
          <div className="absolute top-[5%] left-[5%] w-[35%] h-[28%] bg-[#AEB8FF]/25 rounded-xl" />
          <div className="absolute top-[5%] right-[5%] w-[45%] h-[28%] bg-[#AEB8FF]/20 rounded-xl" />
          <div className="absolute bottom-[5%] left-[5%] w-[35%] h-[28%] bg-[#AEB8FF]/20 rounded-xl" />
          <div className="absolute bottom-[5%] right-[5%] w-[45%] h-[28%] bg-[#AEB8FF]/15 rounded-xl" />

          {/* Pin */}
          <div className="absolute top-[28%] left-[39%] flex flex-col items-center z-10 animate-bounce">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#6F82F6] to-[#3F5BFF] flex items-center justify-center shadow-xl shadow-[#6F82F6]/30">
              <MapPin size={22} stroke="white" strokeWidth={2} />
            </div>
            <div className="-mt-1 w-3 h-3 bg-gradient-to-b from-[#3F5BFF] to-transparent transform rotate-45 translate-y-0" />
          </div>

          {/* Label */}
          <div className="absolute top-[6%] left-[39%] -translate-x-1/2 bg-white rounded-xl px-3 py-1.5 shadow-lg border border-[#AEB8FF]/20 whitespace-nowrap">
            <p className="text-[11px] font-800 text-[#3F5BFF]">Fco. Joaquín Muñoz 3342</p>
          </div>
        </div>
      </div>

      {/* Corner decoration */}
      <div className="absolute bottom-4 right-4 text-[10px] font-600 text-[#4B5563]/40 bg-white/50 px-2 py-1 rounded-lg">
        Mapa de ubicación
      </div>
    </div>
  );
}

function InfoPanel() {
  const { ref, isVisible } = useScrollAnimation();

  const info = [
    {
      icon: <MapPin size={20} stroke="#6F82F6" strokeWidth={1.8} />,
      label: "Dirección",
      value: "Fco. Joaquín Muñoz 3342",
    },
    {
      icon: <Clock size={20} stroke="#6F82F6" strokeWidth={1.8} />,
      label: "Horarios",
      value: "Lun a Vie: 9:00 – 19:00 · Sáb: 9:00 – 13:00",
    },
    {
      icon: <Phone size={20} stroke="#6F82F6" strokeWidth={1.8} />,
      label: "WhatsApp",
      value: "+54 9 11 0000-0000",
    },
  ];

  return (
    <div
      ref={ref}
      className={`flex flex-col gap-6 transition-all duration-700 delay-150 ${
        isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
      }`}
    >
      {/* Info card */}
      <div className="flex-1 p-8 rounded-3xl bg-gradient-to-br from-[#FFF3D8] to-[#F7EFD7] border border-[#AEB8FF]/20 shadow-sm">
        <h3 className="text-xl font-800 text-[#111827] mb-6">Información del consultorio</h3>

        <div className="flex flex-col gap-5">
          {info.map((item, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <p className="text-[12px] font-600 text-[#4B5563] uppercase tracking-wide mb-0.5">
                  {item.label}
                </p>
                <p className="text-[15px] font-700 text-[#111827]">{item.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a
          href="https://maps.google.com/?q=Fco.+Joaquin+Munoz+3342"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-[#6F82F6] to-[#3F5BFF] text-white text-[14px] font-700 shadow-md hover:shadow-[#6F82F6]/30 hover:scale-105 transition-all duration-200"
        >
          <Navigation size={16} />
          Cómo llegar
        </a>
        <a
          href="https://wa.me/5491100000000?text=Hola!%20Quisiera%20consultar%20sobre%20turnos"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl border-2 border-[#AEB8FF] text-[#6F82F6] text-[14px] font-700 hover:bg-[#AEB8FF]/10 transition-all duration-200"
        >
          <WhatsAppIcon />
          Escribinos
        </a>
      </div>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#6F82F6">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.556 4.115 1.529 5.842L0 24l6.335-1.51A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.812 9.812 0 01-5.003-1.368l-.36-.214-3.733.89.927-3.638-.234-.374A9.796 9.796 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
    </svg>
  );
}