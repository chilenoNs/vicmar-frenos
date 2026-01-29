import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServiceHighlight from "@/components/ServiceHighlight";
import ProductGrid from "@/components/ProductGrid";
import LocationSection from "@/components/LocationSection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <Hero />
      <ServiceHighlight />
      <ProductGrid />
      <LocationSection />

      <footer className="w-full bg-black py-8 border-t border-zinc-900 text-center">
        <p className="text-zinc-600 text-sm">
          © {new Date().getFullYear()} Vicmar Frenos. Todos los derechos reservados.
          <br />
          Rancagua, Chile.
        </p>
      </footer>

      <FloatingWhatsApp />
    </main>
  );
}
