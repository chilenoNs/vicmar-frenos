import { Disc, Settings, ShieldCheck } from "lucide-react";

export default function ServiceHighlight() {
    return (
        <section id="servicios" className="w-full bg-zinc-900 py-20 px-4 border-b border-zinc-800">
            <div className="container mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-12">
                    {/* Text Content */}
                    <div className="flex-1 space-y-8">
                        <div className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                            <Settings className="mr-2 h-4 w-4" />
                            Servicio Especializado
                        </div>
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl text-left uppercase">
                            Rectificado de <span className="text-primary">Discos</span> y <span className="text-primary">Tambores</span>
                        </h2>
                        <p className="text-lg text-zinc-400">
                            Recupera la eficiencia de frenado de tu vehículo con nuestro servicio de rectificado de alta precisión.
                            Eliminamos imperfecciones, vibraciones y ruidos para garantizar tu seguridad en la ruta.
                        </p>

                        <ul className="space-y-4">
                            {[
                                "Maquinaria de precisión profesional",
                                "Extendemos la vida útil de tus frenos",
                                "Mejoramos la capacidad de frenado",
                                "Atención rápida y garantizada"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center text-zinc-300">
                                    <ShieldCheck className="mr-3 h-5 w-5 text-primary" />
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Visual/Image Placeholder */}
                    <div className="flex-1 relative aspect-video w-full overflow-hidden rounded-xl bg-zinc-800 border border-zinc-700 shadow-2xl">
                        {/* Using a placeholder image that looks like machinery/brakes */}
                        <div
                            className="absolute inset-0 bg-cover bg-center"
                            style={{
                                backgroundImage: "url('/productos/rectificado.webp')"
                            }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 to-transparent flex items-end p-6">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-primary rounded-lg">
                                    <Disc className="h-8 w-8 text-white" />
                                </div>
                                <div>
                                    <p className="text-white font-bold">Tecnología de Punta</p>
                                    <p className="text-zinc-300 text-sm">Resultados garantizados</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
