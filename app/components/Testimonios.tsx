"use client";

import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { Star, Quote } from "lucide-react";

const testimonios = [
  {
    nombre: "Valentina G.",
    fecha: "Hace 2 semanas",
    texto:
      "Excelente atención y profesionalismo. Me sentí acompañada durante todo el tratamiento. Nunca pensé que ir al dentista podía ser tan tranquilo. ¡Totalmente recomendada!",
    servicio: "Limpieza dental",
    iniciales: "VG",
    color: "from-[#6F82F6] to-[#3F5BFF]",
  },
  {
    nombre: "Agustín M.",
    fecha: "Hace 1 mes",
    texto:
      "Me hice los alineadores invisibles y el resultado es increíble. La Dra. Mariana explica todo con mucha claridad y paciencia. El consultorio es muy cálido y moderno.",
    servicio: "Alineadores invisibles",
    iniciales: "AM",
    color: "from-[#AEB8FF] to-[#6F82F6]",
  },
  {
    nombre: "Carolina T.",
    fecha: "Hace 3 semanas",
    texto:
      "Después de años con miedo al dentista, encontré un lugar donde me siento completamente segura. La atención es 10/10, el ambiente es hermoso y los resultados son perfectos.",
    servicio: "Control odontológico",
    iniciales: "CT",
    color: "from-[#6F82F6] to-[#3F5BFF]",
  },
];

export default function Testimonios() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="testimonios" className="py-24 bg-gradient-to-b from-white to-[#F7EFD7]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#AEB8FF]/20 text-[#6F82F6] text-[13px] font-700 tracking-wide uppercase mb-4">
            Reseñas reales
          </span>
          <h2 className="text-4xl sm:text-5xl font-900 text-[#111827] mb-4">
            Lo que dicen nuestros pacientes
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill="#6F82F6" stroke="none" />
              ))}
            </div>
            <span className="text-2xl font-900 text-[#3F5BFF]">5.0</span>
            <span className="text-[#4B5563] font-500">en Google</span>
          </div>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonios.map((t, i) => (
            <TestimonioCard key={i} testimonio={t} delay={i * 120} />
          ))}
        </div>

        {/* Google badge */}
        <GoogleBadge />
      </div>
    </section>
  );
}

function TestimonioCard({
  testimonio,
  delay,
}: {
  testimonio: (typeof testimonios)[0];
  delay: number;
}) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`relative p-6 rounded-3xl bg-white border border-[#AEB8FF]/20 shadow-sm hover:shadow-lg hover:shadow-[#6F82F6]/10 hover:-translate-y-1 transition-all duration-300 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Quote icon */}
      <div className="absolute top-5 right-5 text-[#AEB8FF]/40">
        <Quote size={28} fill="#AEB8FF" stroke="none" />
      </div>

      {/* Stars */}
      <div className="flex gap-0.5 mb-4">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={14} fill="#6F82F6" stroke="none" />
        ))}
      </div>

      {/* Texto */}
      <p className="text-[14px] text-[#4B5563] leading-relaxed mb-5 font-400">
        &ldquo;{testimonio.texto}&rdquo;
      </p>

      {/* Service tag */}
      <div className="inline-block px-2.5 py-1 rounded-full bg-[#AEB8FF]/15 text-[#6F82F6] text-[11px] font-700 mb-4">
        {testimonio.servicio}
      </div>

      {/* Author */}
      <div className="flex items-center gap-3 pt-4 border-t border-[#F3F4F6]">
        <div
          className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonio.color} flex items-center justify-center text-white text-[13px] font-800`}
        >
          {testimonio.iniciales}
        </div>
        <div>
          <p className="text-[14px] font-800 text-[#111827]">{testimonio.nombre}</p>
          <p className="text-[12px] text-[#4B5563]">{testimonio.fecha} · Google</p>
        </div>
      </div>
    </div>
  );
}

function GoogleBadge() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 p-6 rounded-3xl bg-white border border-[#AEB8FF]/20 shadow-sm max-w-xl mx-auto transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div className="flex items-center gap-3">
        <GoogleIcon />
        <div>
          <p className="font-800 text-[#111827] text-[15px]">Google Reviews</p>
          <div className="flex items-center gap-1 mt-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={13} fill="#F59E0B" stroke="none" />
            ))}
            <span className="text-[13px] font-700 text-[#111827] ml-1">5.0</span>
            <span className="text-[12px] text-[#4B5563] ml-1">· +50 reseñas</span>
          </div>
        </div>
      </div>
      <a
        href="https://google.com"
        target="_blank"
        rel="noopener noreferrer"
        className="px-5 py-2.5 rounded-xl border border-[#AEB8FF] text-[#6F82F6] text-[13px] font-700 hover:bg-[#AEB8FF]/10 transition-colors whitespace-nowrap"
      >
        Ver todas las reseñas
      </a>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}