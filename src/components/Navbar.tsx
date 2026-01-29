import Link from "next/link";
import { Wrench } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center space-x-2">
                    <Wrench className="h-6 w-6 text-primary" />
                    <span className="text-xl font-bold tracking-tight text-white uppercase">
                        Vicmar Frenos
                    </span>
                </Link>
                <div className="hidden md:flex gap-6">
                    <Link href="#servicios" className="text-sm font-medium text-zinc-400 hover:text-primary transition-colors">
                        Servicios
                    </Link>
                    <Link href="#productos" className="text-sm font-medium text-zinc-400 hover:text-primary transition-colors">
                        Productos
                    </Link>
                    <Link href="#ubicacion" className="text-sm font-medium text-zinc-400 hover:text-primary transition-colors">
                        Ubicación
                    </Link>
                </div>
                <Link
                    href="https://wa.me/56994401411?text=Hola%20buenas,%20quisiera%20consultar%20por%20un%20producto%20y/o%20servicio"
                    target="_blank"
                    className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-rose-600 transition-colors"
                >
                    Contacto
                </Link>
            </div>
        </nav>
    );
}
