import Link from "next/link";
import { MessageCircle } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative h-[600px] w-full flex items-center justify-center overflow-hidden border-b border-zinc-800">
            {/* Background with overlay */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-t from-background via-black/80 to-black/60 z-10" />
                {/* Placeholder for high quality background image - using a dark industrial texture or car part image */}
                <div
                    className="h-full w-full bg-cover bg-center"
                    style={{
                        backgroundImage: "url('/productos/principal.webp')"
                    }}
                />
            </div>

            <div className="relative z-20 container px-4 text-center">
                <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl lg:text-7xl uppercase">
                    Expertos en <span className="text-primary">Frenos</span> y <span className="text-primary">Repuestos</span>
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300 sm:text-xl">
                    Venta de insumos y Servicio de Rectificado de Discos y Tambores en Rancagua.
                    Calidad profesional y confianza.
                </p>
                <div className="mt-10 flex justify-center gap-4">
                    <Link
                        href="https://wa.me/56933954156?text=Hola%20buenas,%20quisiera%20consultar%20por%20un%20producto%20y/o%20servicio"
                        target="_blank"
                        className="flex items-center gap-2 rounded-md bg-primary px-8 py-3 text-lg font-bold text-white shadow-lg shadow-rose-900/20 hover:bg-rose-600 hover:scale-105 transition-all"
                    >
                        <MessageCircle className="h-6 w-6" />
                        Cotizar por WhatsApp
                    </Link>
                </div>
            </div>
        </section>
    );
}
