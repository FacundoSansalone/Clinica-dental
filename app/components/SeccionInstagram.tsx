"use client";

import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { ArrowRight, Sparkles } from "lucide-react";

const posts = [
  {
    tag: "Consejos de verano",
    title: "3 tips de salud bucal para tus vacaciones",
    body: "Cepillo de viaje, hilo dental y agua: lo que no puede faltar. Descubrí cómo mantener tu rutina aunque estés de vacaciones.",
    bg: "bg-gradient-to-br from-[#AEB8FF]/30 to-[#6F82F6]/20",
    textColor: "text-[#3F5BFF]",
    emoji: "🌞",
    tips: ["Llevá tu kit dental", "Hidratate bien", "Evitá el exceso de azúcar"],
  },
  {
    tag: "Salud bucal",
    title: "4 motivos para realizarte una limpieza dental",
    body: "La limpieza profesional previene caries, cuida tus encías y te da una sonrisa más blanca y fresca en poco tiempo.",
    bg: "bg-gradient-to-br from-[#FFF3D8] to-[#F7EFD7]",
    textColor: "text-[#111827]",
    emoji: "✨",
    tips: ["Previene caries", "Mejora la estética", "Cuida las encías", "Mejor aliento"],
  },
  {
    tag: "Bienestar",
    title: "Cómo reducir la ansiedad en el dentista",
    body: "La ansiedad dental es más común de lo que pensás. Te contamos cómo prepararte para que cada visita sea tranquila.",
    bg: "bg-gradient-to-br from-[#AEB8FF]/20 to-[#AEB8FF]/40",
    textColor: "text-[#3F5BFF]",
    emoji: "🧘",
    tips: ["Respirá profundo", "Contanos tus miedos", "Música relajante", "Vení acompañada/o"],
  },
];

export default function SeccionInstagram() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#AEB8FF]/20 text-[#6F82F6] text-[13px] font-700 tracking-wide uppercase mb-4">
            <Sparkles size={13} />
            Consejos y bienestar
          </div>
          <h2 className="text-4xl sm:text-5xl font-900 text-[#111827] mb-4">
            También te ayudamos a cuidar tu sonrisa todos los días
          </h2>
          <p className="text-[#4B5563] text-lg max-w-xl mx-auto">
            Contenido pensado para que la salud bucal sea parte de tu vida cotidiana.
          </p>
        </div>

        {/* Posts grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <PostCard key={i} post={post} delay={i * 120} />
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl border-2 border-[#AEB8FF] text-[#6F82F6] text-[15px] font-700 hover:bg-[#AEB8FF]/10 hover:scale-105 transition-all duration-200"
          >
            <InstagramIcon />
            Ver más en Instagram
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function PostCard({
  post,
  delay,
}: {
  post: (typeof posts)[0];
  delay: number;
}) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`group relative rounded-3xl overflow-hidden ${post.bg} border border-white/60 shadow-sm hover:shadow-xl hover:shadow-[#6F82F6]/10 hover:-translate-y-1.5 transition-all duration-300 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {/* Header bar */}
      <div className="px-6 pt-6 pb-3">
        <div className="flex items-center justify-between mb-3">
          <span className="px-3 py-1 rounded-full bg-white/70 text-[#6F82F6] text-[11px] font-700 uppercase tracking-wide">
            {post.tag}
          </span>
          <span className="text-2xl">{post.emoji}</span>
        </div>

        <h3 className={`text-[20px] font-900 ${post.textColor} leading-tight mb-3`}>
          {post.title}
        </h3>
        <p className="text-[13px] text-[#4B5563] leading-relaxed">{post.body}</p>
      </div>

      {/* Tips list */}
      <div className="px-6 pb-6 pt-2">
        <ul className="space-y-2">
          {post.tips.map((tip, i) => (
            <li key={i} className="flex items-center gap-2.5">
              <div className="w-1.5 h-1.5 rounded-full bg-[#6F82F6] flex-shrink-0" />
              <span className="text-[13px] font-600 text-[#111827]">{tip}</span>
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div className="mt-5 flex items-center gap-2 pt-4 border-t border-white/40">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#6F82F6] to-[#3F5BFF] flex items-center justify-center">
            <span className="text-white text-[10px] font-800">MB</span>
          </div>
          <span className="text-[12px] text-[#4B5563] font-600">
            Odontología Integral Dra. Mariana Brum
          </span>
        </div>
      </div>

      {/* Hover decoration */}
      <div className="absolute top-4 right-4 w-16 h-16 rounded-full bg-white/20 blur-xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#6F82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="#6F82F6" stroke="none" />
    </svg>
  );
}