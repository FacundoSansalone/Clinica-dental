"use client";

import { useScrollAnimation } from "../hooks/useScrollAnimation";

export default function CTAFinal() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      id="contacto"
      className="py-24 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#3F5BFF] via-[#6F82F6] to-[#AEB8FF]" />

      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-white/5 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 rounded-full bg-white/5 blur-2xl pointer-events-none" />

      {/* Circles decoration */}
      <div className="absolute top-8 left-8 w-32 h-32 rounded-full border border-white/15 pointer-events-none" />
      <div className="absolute bottom-8 right-8 w-48 h-48 rounded-full border border-white/10 pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-16 h-16 rounded-full bg-white/8 pointer-events-none" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div
          ref={ref}
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm mb-8">
            <ToothIcon />
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-900 text-white leading-tight mb-6">
            No postergues tu salud bucal
          </h2>
          <p className="text-xl text-white/80 font-400 max-w-xl mx-auto mb-12 leading-relaxed">
            Agendá tu consulta y da el primer paso hacia una sonrisa más sana, más segura y más vos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/5491100000000?text=Hola!%20Quisiera%20agendar%20una%20consulta%20odontologica"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-10 py-4.5 rounded-2xl bg-white text-[#3F5BFF] text-[16px] font-800 shadow-2xl hover:shadow-white/20 hover:scale-105 transition-all duration-200"
            >
              <WhatsAppIcon />
              Agendar por WhatsApp
            </a>
            <a
              href="tel:+5491100000000"
              className="inline-flex items-center justify-center gap-2 px-8 py-4.5 rounded-2xl border-2 border-white/30 text-white text-[16px] font-700 hover:bg-white/10 transition-all duration-200 backdrop-blur-sm"
            >
              Llamar al consultorio
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6 mt-14">
            {[
              "Sin lista de espera",
              "Turnos flexibles",
              "Primera consulta gratuita",
              "Financiación disponible",
            ].map((badge) => (
              <div
                key={badge}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/15"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
                <span className="text-white text-[13px] font-600">{badge}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ToothIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2C8.5 2 6 4.5 6 7c0 1.5.5 3 1 4.5L8 19c.3 1.2 1.2 2 2.5 2 1 0 1.5-.5 1.5-1.5V17h0v1.5c0 1 .5 1.5 1.5 1.5C14.8 21 15.7 20.2 16 19l1-7.5c.5-1.5 1-3 1-4.5C18 4.5 15.5 2 12 2z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#3F5BFF">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.556 4.115 1.529 5.842L0 24l6.335-1.51A11.943 11.943 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.812 9.812 0 01-5.003-1.368l-.36-.214-3.733.89.927-3.638-.234-.374A9.796 9.796 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
    </svg>
  );
}