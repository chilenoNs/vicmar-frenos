import Link from "next/link";
import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
    return (
        <Link
            href="https://wa.me/56994401411?text=Hola%20buenas,%20quisiera%20consultar%20por%20un%20producto%20y/o%20servicio"
            target="_blank"
            className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl hover:bg-[#128C7E] hover:scale-110 transition-all duration-300"
            aria-label="Chat en WhatsApp"
        >
            <MessageCircle className="h-8 w-8" />
        </Link>
    );
}
