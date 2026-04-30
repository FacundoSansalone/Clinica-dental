"use client";

import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { Award, Layers, Cpu, Users } from "lucide-react";

const razones = [
  {
    icon: <Award size={26} stroke="#6F82F6" strokeWidth={1.8} />,
    title: "Profesionales con experiencia",
    desc: "Más de 10 años de trayectoria formando y actualizando nuestros conocimientos para brindarte la mejor atención.",
    accent: "from-[#AEB8FF]/40 to-[#6F82F6]/10",
  },
  {
    icon: <Layers size={26} stroke="#6F82F6" strokeWidth={1.8} />,
    title: "Tratamientos integrales",
    desc: "Desde la primera consulta hasta el seguimiento, te acompañamos en todo el proceso de cuidado dental.",
    accent: "from-[#FFF3D8] to-[#F7EFD7]",
  },
  {
    icon: <Cpu size={26} stroke="#6F82F6" strokeWidth={1.8} />,
    title: "Tecnología y cuidado",
    desc: "Utilizamos equipamiento moderno con los más altos estándares de esterilización y seguridad.",
    accent: "from-[#AEB8FF]/40 to-[#6F82F6]/10",
  },
  {
    icon: <Users size={26} stroke="#6F82F6" strokeWidth={1.8} />,
    title: "Cercanía en cada consulta",
    desc: "Te escuchamos, te explicamos y te acompañamos en cada decisión. Tu confianza es lo más importante.",
    accent: "from-[#FFF3D8] to-[#F7EFD7]",
  },
];

export default function PorQueElegirnos() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #AEB8FF22 0%, #FFF3D880 50%, #AEB8FF15 100%)" }}
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-[#6F82F6]/8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#FFF3D8]/80 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#6F82F6]/10 text-[#6F82F6] text-[13px] font-700 tracking-wide uppercase mb-4">
            Nuestras ventajas
          </span>
          <h2 className="text-4xl sm:text-5xl font-900 text-[#111827] mb-4">
            ¿Por qué elegirnos?
          </h2>
          <p className="text-[#4B5563] text-lg max-w-xl mx-auto">
            Porque creemos que la odontología puede ser una experiencia positiva. Así trabajamos cada día.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {razones.map((r, i) => (
            <RazonCard key={i} {...r} delay={i * 100} />
          ))}
        </div>

        {/* Bottom CTA strip */}
        <BottomStrip />
      </div>
    </section>
  );
}

function RazonCard({
  icon,
  title,
  desc,
  accent,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  accent: string;
  delay: number;
}) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`relative p-6 rounded-3xl bg-gradient-to-br ${accent} border border-white/70 shadow-sm hover:shadow-lg hover:shadow-[#6F82F6]/10 hover:-translate-y-1 transition-all duration-300 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-[16px] font-800 text-[#111827] mb-2 leading-tight">{title}</h3>
      <p className="text-[13px] text-[#4B5563] leading-relaxed">{desc}</p>
    </div>
  );
}

function BottomStrip() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`mt-16 p-8 rounded-3xl bg-white border border-[#AEB8FF]/20 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <div>
        <h3 className="text-xl font-800 text-[#111827] mb-1">
          ¿Tenés alguna duda sobre un tratamiento?
        </h3>
        <p className="text-[#4B5563] text-[14px]">
          Consultanos sin compromiso, con gusto te asesoramos.
        </p>
      </div>
      <a
        href="https://wa.me/5491100000000?text=Hola!%20Tengo%20una%20consulta"
        target="_blank"
        rel="noopener noreferrer"
        className="flex-shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#6F82F6] to-[#3F5BFF] text-white text-[14px] font-700 shadow-md hover:shadow-[#6F82F6]/30 hover:scale-105 transition-all duration-200 whitespace-nowrap"
      >
        Consultar ahora
      </a>
    </div>
  );
}