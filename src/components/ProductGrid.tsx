import { Car, Droplets, SprayCan, Zap, Wrench } from "lucide-react";

const CATEGORIES = [
    {
        name: "Pastillas de Freno",
        icon: Car,
        desc: "Gran variedad de marcas y modelos",
        image: "/productos/pastilla freno.webp"
    },
    {
        name: "Líquido de Freno",
        icon: Droplets,
        desc: "Seguridad hidráulica garantizada",
        image: "/productos/liquidofrenos.webp"
    },
    {
        name: "Siliconas y Grasas",
        icon: SprayCan,
        desc: "Mantenimiento y cuidado",
        image: "/productos/Silicona-Auto.webp"
    },
    {
        name: "Antioxidantes",
        icon: ShieldCheck,
        iconComp: <Wrench className="h-8 w-8 text-primary group-hover:text-white transition-colors" />,
        desc: "Protección contra el óxido",
        image: "/productos/antioxidante.webp"
    },
    {
        name: "Ampolletas y Accesorios",
        icon: Zap,
        desc: "Iluminación y equipamiento",
        image: "/productos/ampolletas.webp"
    },
    {
        name: "Refrigerantes",
        icon: Droplets,
        desc: "Control de temperatura óptimo",
        image: "/productos/refrigerante.webp"
    }
];

import { ShieldCheck } from "lucide-react"; // Import missing icon

export default function ProductGrid() {
    return (
        <section id="productos" className="w-full bg-black py-20 px-4">
            <div className="container mx-auto">
                <div className="mb-12 text-center">
                    <h2 className="text-3xl font-extrabold text-white sm:text-4xl uppercase">
                        Catálogo de <span className="text-primary">Productos</span>
                    </h2>
                    <p className="mt-4 text-zinc-400">
                        Encuentra todo lo que necesitas para tu vehículo en un solo lugar.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {CATEGORIES.map((cat, idx) => (
                        <div key={idx} className="group relative overflow-hidden rounded-xl bg-zinc-900 border border-zinc-800 hover:border-primary/50 transition-all duration-300">
                            {/* Image Background with Gradient */}
                            <div className="aspect-[4/3] w-full overflow-hidden">
                                <div
                                    className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110 opacity-60 group-hover:opacity-40"
                                    style={{ backgroundImage: `url('${cat.image}')` }}
                                />
                            </div>

                            {/* Content Overlay */}
                            <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black via-black/80 to-transparent p-6">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="rounded-lg bg-zinc-800 p-2 group-hover:bg-primary transition-colors duration-300">
                                        {cat.icon ? <cat.icon className="h-6 w-6 text-primary group-hover:text-white" /> : cat.iconComp}
                                    </div>
                                    <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                                        {cat.name}
                                    </h3>
                                </div>
                                <p className="text-sm text-zinc-400 pl-[3.25rem]">
                                    {cat.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
