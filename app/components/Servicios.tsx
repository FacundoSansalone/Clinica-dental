"use client";

import { useScrollAnimation } from "../hooks/useScrollAnimation";

const servicios = [
  {
    icon: <CleanIcon />,
    title: "Limpieza dental",
    desc: "Eliminamos el sarro y la placa bacteriana para una boca sana y una sonrisa brillante.",
    color: "from-[#AEB8FF]/30 to-[#6F82F6]/10",
  },
  {
    icon: <ImplantIcon />,
    title: "Implantes dentales",
    desc: "Soluciones permanentes y naturales para recuperar tu sonrisa con total confianza.",
    color: "from-[#FFF3D8] to-[#F7EFD7]",
  },
  {
    icon: <AlignerIcon />,
    title: "Alineadores invisibles",
    desc: "Ortodoncia discreta y efectiva para alinear tus dientes sin brackets visibles.",
    color: "from-[#AEB8FF]/30 to-[#6F82F6]/10",
  },
  {
    icon: <PreventIcon />,
    title: "Salud bucal preventiva",
    desc: "Controles periódicos y educación dental para prevenir problemas antes de que aparezcan.",
    color: "from-[#FFF3D8] to-[#F7EFD7]",
  },
  {
    icon: <RehabIcon />,
    title: "Rehabilitación oral",
    desc: "Restauramos la función y estética de tu boca con tratamientos integrales personalizados.",
    color: "from-[#AEB8FF]/30 to-[#6F82F6]/10",
  },
  {
    icon: <ControlIcon />,
    title: "Control odontológico",
    desc: "Revisaciones generales para mantener tu salud bucal siempre en óptimas condiciones.",
    color: "from-[#FFF3D8] to-[#F7EFD7]",
  },
];

export default function Servicios() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="servicios" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#AEB8FF]/20 text-[#6F82F6] text-[13px] font-700 tracking-wide uppercase mb-4">
            Lo que ofrecemos
          </span>
          <h2 className="text-4xl sm:text-5xl font-900 text-[#111827] mb-4">
            Nuestros servicios
          </h2>
          <p className="text-[#4B5563] text-lg max-w-xl mx-auto font-400">
            Tratamientos pensados para cada etapa de tu salud bucal, con la calidez y el profesionalismo que merecés.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicios.map((s, i) => (
            <ServiceCard key={i} {...s} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  icon,
  title,
  desc,
  color,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  color: string;
  delay: number;
}) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`group relative p-6 rounded-3xl bg-gradient-to-br ${color} border border-white/80 shadow-sm hover:shadow-xl hover:shadow-[#6F82F6]/10 hover:-translate-y-1 transition-all duration-300 cursor-default ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Icon */}
      <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-5 group-hover:shadow-[#6F82F6]/20 group-hover:scale-110 transition-all duration-300">
        {icon}
      </div>

      <h3 className="text-[18px] font-800 text-[#111827] mb-2">{title}</h3>
      <p className="text-[14px] text-[#4B5563] font-400 leading-relaxed">{desc}</p>

      {/* Accent dot */}
      <div className="absolute top-5 right-5 w-2 h-2 rounded-full bg-[#6F82F6]/40" />
    </div>
  );
}

// Icons SVG
function CleanIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6F82F6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C8.5 2 6 4.5 6 7c0 1.5.5 3 1 4.5L8 19c.3 1.2 1.2 2 2.5 2 1 0 1.5-.5 1.5-1.5V17h0v1.5c0 1 .5 1.5 1.5 1.5C14.8 21 15.7 20.2 16 19l1-7.5c.5-1.5 1-3 1-4.5C18 4.5 15.5 2 12 2z" />
    </svg>
  );
}

function ImplantIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6F82F6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="2" width="6" height="8" rx="2" />
      <path d="M12 10v12" />
      <path d="M9 16h6" />
      <path d="M9 20h6" />
    </svg>
  );
}

function AlignerIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6F82F6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9c0-2 1.5-4 3-4s3 2 3 2 1.5-2 3-2 3 2 3 4c0 3-2 6-6 8C8 15 6 12 6 9z" />
    </svg>
  );
}

function PreventIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6F82F6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function RehabIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6F82F6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12h8" />
      <path d="M12 8v8" />
    </svg>
  );
}

function ControlIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6F82F6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
      <path d="M8 15l2 2 4-4" />
    </svg>
  );
}