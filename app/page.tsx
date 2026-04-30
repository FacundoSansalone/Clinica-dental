import Header from "./components/Header";
import Hero from "./components/Hero";
import Servicios from "./components/Servicios";
import SeccionEmocional from "./components/SeccionEmocional";
import PorQueElegirnos from "./components/PorQueElegirnos";
import SeccionInstagram from "./components/SeccionInstagram";
import Testimonios from "./components/Testimonios";
import Ubicacion from "./components/Ubicacion";
import CTAFinal from "./components/CTAFinal";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col flex-1">
      <Header />
      <Hero />
      <Servicios />
      <SeccionEmocional />
      <PorQueElegirnos />
      <SeccionInstagram />
      <Testimonios />
      <Ubicacion />
      <CTAFinal />
      <Footer />
    </main>
  );
}