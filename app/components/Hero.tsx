"use client";

import { useEffect, useRef } from "react";
import { Star, CalendarCheck, ChevronDown } from "lucide-react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const timer = setTimeout(() => {
      el.classList.add("opacity-100", "translate-y-0");
      el.classList.remove("opacity-0", "translate-y-6");
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#FFF3D8] via-white to-[#F3F4F6] pt-20"
    >
      {/* Organic blobs */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-[#AEB8FF]/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#FFF3D8]/60 blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[200px] h-[200px] rounded-full bg-[#AEB8FF]/10 blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text content */}
          <div
            ref={ref}
            className="opacity-0 translate-y-6 transition-all duration-700 ease-out order-2 lg:order-1"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-[#AEB8FF]/30 mb-6">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} fill="#6F82F6" stroke="none" />
                ))}
              </div>
              <span className="text-[13px] font-700 text-[#3F5BFF]">5.0</span>
              <span className="text-[13px] text-[#4B5563] font-500">
                · Pacientes felices
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-900 text-[#111827] leading-[1.05] mb-6">
              Tu nueva{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6F82F6] to-[#3F5BFF]">
                sonrisa
              </span>{" "}
              empieza hoy
            </h1>

            <p className="text-lg sm:text-xl text-[#4B5563] font-400 leading-relaxed mb-10 max-w-md">
              Atención odontológica integral, cercana y profesional para que
              cuides tu salud bucal con tranquilidad.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://wa.me/5491100000000?text=Hola!%20Quisiera%20agendar%20una%20consulta"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#6F82F6] to-[#3F5BFF] text-white text-[16px] font-800 shadow-lg shadow-[#6F82F6]/25 hover:shadow-[#6F82F6]/40 hover:scale-105 transition-all duration-200"
              >
                <CalendarCheck size={20} />
                Agendar consulta
              </a>
              <button
                onClick={() => {
                  const el = document.querySelector("#servicios");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl border-2 border-[#AEB8FF] text-[#6F82F6] text-[16px] font-700 hover:bg-[#AEB8FF]/10 transition-all duration-200 cursor-pointer"
              >
                Ver servicios
              </button>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-8 mt-12">
              {[
                { num: "+500", label: "Pacientes atendidos" },
                { num: "10+", label: "Años de experiencia" },
                { num: "100%", label: "Satisfacción garantizada" },
              ].map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-900 text-[#3F5BFF]">{s.num}</p>
                  <p className="text-[13px] text-[#4B5563] font-500">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Visual side */}
          <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end">
            {/* Main image card */}
            <div className="relative w-full max-w-md">
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl shadow-[#6F82F6]/20 aspect-[4/5]">
                <div className="absolute inset-0 bg-gradient-to-br from-[#AEB8FF]/40 via-[#FFF3D8]/30 to-[#6F82F6]/20" />
                {/* Placeholder visual for the clinic image */}
                <div className="w-full h-full bg-gradient-to-br from-[#EEF0FF] to-[#FFF3D8] flex items-center justify-center">
                  <SmileIllustration />
                </div>
              </div>

              {/* Floating card top-left */}
              <div className="absolute -left-6 top-12 bg-white rounded-2xl p-3 shadow-xl border border-[#AEB8FF]/20 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#AEB8FF]/20 flex items-center justify-center">
                  <Star size={18} fill="#6F82F6" stroke="none" />
                </div>
                <div>
                  <p className="text-[12px] font-700 text-[#111827]">Atención 5 estrellas</p>
                  <p className="text-[11px] text-[#4B5563]">Reseñas verificadas</p>
                </div>
              </div>

              {/* Floating card bottom-right */}
              <div className="absolute -right-4 bottom-12 bg-white rounded-2xl p-3 shadow-xl border border-[#AEB8FF]/20">
                <p className="text-[11px] text-[#4B5563] font-500">Próximo turno</p>
                <p className="text-[13px] font-800 text-[#3F5BFF]">Disponible hoy</p>
                <div className="mt-1 w-full h-1.5 rounded-full bg-[#AEB8FF]/30">
                  <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#6F82F6] to-[#3F5BFF]" />
                </div>
              </div>

              {/* Decorative circle */}
              <div className="absolute -bottom-8 -left-8 w-40 h-40 rounded-full border-4 border-[#AEB8FF]/30 pointer-events-none" />
              <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-[#FFF3D8] pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => {
          const el = document.querySelector("#servicios");
          el?.scrollIntoView({ behavior: "smooth" });
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#4B5563]/50 hover:text-[#6F82F6] transition-colors cursor-pointer animate-bounce"
      >
        <span className="text-[11px] font-500 tracking-widest uppercase">
          Explorar
        </span>
        <ChevronDown size={20} />
      </button>
    </section>
  );
}

function SmileIllustration() {
  return (
    <svg
      width="220"
      height="220"
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Face circle */}
      <circle cx="110" cy="110" r="90" fill="#FFF3D8" />
      <circle cx="110" cy="110" r="80" fill="#FEFEFE" stroke="#AEB8FF" strokeWidth="2" />
      {/* Eyes */}
      <ellipse cx="85" cy="95" rx="7" ry="8" fill="#6F82F6" />
      <ellipse cx="135" cy="95" rx="7" ry="8" fill="#6F82F6" />
      <ellipse cx="83" cy="93" rx="2.5" ry="3" fill="white" />
      <ellipse cx="133" cy="93" rx="2.5" ry="3" fill="white" />
      {/* Smile */}
      <path
        d="M80 125 Q110 155 140 125"
        stroke="#6F82F6"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Teeth */}
      <path
        d="M90 125 Q110 140 130 125"
        fill="white"
        stroke="#AEB8FF"
        strokeWidth="1.5"
      />
      <line x1="110" y1="125" x2="110" y2="138" stroke="#AEB8FF" strokeWidth="1" />
      {/* Cheeks */}
      <ellipse cx="72" cy="118" rx="12" ry="7" fill="#AEB8FF" opacity="0.3" />
      <ellipse cx="148" cy="118" rx="12" ry="7" fill="#AEB8FF" opacity="0.3" />

      {/* Decorative tooth */}
      <g transform="translate(155, 40)">
        <path
          d="M20 2C14 2 10 6 10 11c0 2.5.8 5 1.5 7.5L13 32c.4 2 2 3.5 4 3.5 1.7 0 2.5-.8 2.5-2.5v-2.5h1v2.5c0 1.7.8 2.5 2.5 2.5 2 0 3.6-1.5 4-3.5l1.5-13.5c.7-2.5 1.5-5 1.5-7.5C30 6 26 2 20 2z"
          fill="none"
          stroke="#6F82F6"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Sparkles */}
      <g opacity="0.6">
        <path d="M40 60 L43 65 L48 65 L44 69 L46 74 L40 71 L34 74 L36 69 L32 65 L37 65 Z" fill="#AEB8FF" />
        <path d="M175 170 L177 174 L181 174 L178 177 L179 181 L175 178 L171 181 L172 177 L169 174 L173 174 Z" fill="#AEB8FF" />
        <circle cx="55" cy="170" r="4" fill="#FFF3D8" stroke="#AEB8FF" strokeWidth="2" />
        <circle cx="170" cy="45" r="3" fill="#FFF3D8" stroke="#AEB8FF" strokeWidth="1.5" />
      </g>
    </svg>
  );
}