"use client";

import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { Heart, Leaf, MessageCircle } from "lucide-react";

const beneficios = [
  {
    icon: <Heart size={22} stroke="#6F82F6" fill="#AEB8FF" strokeWidth={1.5} />,
    title: "Atención personalizada",
    desc: "Cada paciente es único. Adaptamos cada tratamiento a tus necesidades, tiempos y objetivos personales.",
  },
  {
    icon: <Leaf size={22} stroke="#6F82F6" strokeWidth={1.8} />,
    title: "Ambiente cálido y tranquilo",
    desc: "Nuestro consultorio está diseñado para que te sientas cómoda/o y relajada/o desde el primer momento.",
  },
  {
    icon: <MessageCircle size={22} stroke="#6F82F6" strokeWidth={1.8} />,
    title: "Explicación clara de cada tratamiento",
    desc: "Te explicamos todo lo que necesitás saber en cada etapa, sin tecnicismos y con total transparencia.",
  },
];

export default function SeccionEmocional() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="sobre" className="py-24 bg-gradient-to-b from-[#F7EFD7]/50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div
            ref={ref}
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#AEB8FF]/20 text-[#6F82F6] text-[13px] font-700 tracking-wide uppercase mb-6">
              Nuestra filosofía
            </span>
            <h2 className="text-4xl sm:text-5xl font-900 text-[#111827] leading-tight mb-6">
              Ir al odontólogo no tiene que ser una experiencia incómoda
            </h2>
            <p className="text-lg text-[#4B5563] font-400 leading-relaxed mb-10">
              Creamos un espacio pensado para que te sientas segura/o, acompañada/o y tranquila/o en cada etapa del proceso. Tu bienestar es nuestra prioridad.
            </p>

            {/* Benefits */}
            <div className="flex flex-col gap-5">
              {beneficios.map((b, i) => (
                <BenefitRow key={i} {...b} delay={i * 150} isVisible={isVisible} />
              ))}
            </div>
          </div>

          {/* Right: visual */}
          <VisualPanel />
        </div>
      </div>
    </section>
  );
}

function BenefitRow({
  icon,
  title,
  desc,
  delay,
  isVisible,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  delay: number;
  isVisible: boolean;
}) {
  return (
    <div
      className={`flex gap-4 transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
      style={{ transitionDelay: `${300 + delay}ms` }}
    >
      <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-[#AEB8FF]/20 flex items-center justify-center">
        {icon}
      </div>
      <div>
        <h4 className="text-[16px] font-800 text-[#111827] mb-1">{title}</h4>
        <p className="text-[14px] text-[#4B5563] font-400 leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}

function VisualPanel() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`relative transition-all duration-700 delay-200 ${
        isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
      }`}
    >
      {/* Main card */}
      <div className="relative rounded-[2.5rem] bg-gradient-to-br from-[#AEB8FF]/30 to-[#6F82F6]/10 p-8 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#FFF3D8]/80 blur-2xl" />
        <div className="absolute bottom-0 left-0 w-36 h-36 rounded-full bg-[#AEB8FF]/30 blur-2xl" />

        <div className="relative z-10">
          {/* Quote */}
          <div className="text-6xl text-[#6F82F6]/30 font-900 leading-none mb-2">"</div>
          <p className="text-xl font-700 text-[#111827] leading-relaxed mb-6">
            Cada visita es una oportunidad de sonreír más y mejor. Estamos acá para acompañarte.
          </p>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#6F82F6] to-[#3F5BFF] flex items-center justify-center text-white font-800 text-lg">
              M
            </div>
            <div>
              <p className="font-800 text-[#111827] text-[15px]">Dra. Mariana Brum</p>
              <p className="text-[#4B5563] text-[13px]">Odontóloga especialista</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats cards row */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="rounded-2xl bg-white border border-[#AEB8FF]/20 shadow-sm p-5 text-center">
          <p className="text-3xl font-900 text-[#3F5BFF]">+500</p>
          <p className="text-[13px] text-[#4B5563] font-500 mt-1">Pacientes felices</p>
        </div>
        <div className="rounded-2xl bg-gradient-to-br from-[#6F82F6] to-[#3F5BFF] shadow-lg p-5 text-center">
          <p className="text-3xl font-900 text-white">10+</p>
          <p className="text-[13px] text-white/80 font-500 mt-1">Años de trayectoria</p>
        </div>
      </div>

      {/* Decorative */}
      <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full border-4 border-[#AEB8FF]/25 pointer-events-none" />
      <div className="absolute -bottom-4 -left-4 w-16 h-16 rounded-full bg-[#FFF3D8] pointer-events-none" />
    </div>
  );
}