import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";

export default function LocationSection() {
    return (
        <section id="ubicacion" className="w-full bg-zinc-900 py-20 px-4 border-t border-zinc-800">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 overflow-hidden rounded-2xl bg-black border border-zinc-800 shadow-2xl">

                    {/* Contact Info */}
                    <div className="p-8 lg:p-12 flex flex-col justify-center space-y-8">
                        <div>
                            <h2 className="text-3xl font-extrabold text-white uppercase mb-2">
                                Visítanos en <span className="text-primary">Rancagua</span>
                            </h2>
                            <p className="text-zinc-400">
                                Estamos ubicados estratégicamente para atender todas tus necesidades automotrices.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start">
                                <MapPin className="mr-4 h-6 w-6 text-primary shrink-0 mt-1" />
                                <div>
                                    <h3 className="text-lg font-bold text-white">Dirección</h3>
                                    <p className="text-zinc-300">Santa Gemita 104, Rancagua.</p>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <MessageCircle className="mr-4 h-6 w-6 text-primary shrink-0 mt-1" />
                                <div>
                                    <h3 className="text-lg font-bold text-white">WhatsApp / Teléfono</h3>
                                    <p className="text-zinc-300">+56 9 9440 1411</p>
                                    <a href="https://wa.me/56994401411?text=Hola%20buenas,%20quisiera%20consultar%20por%20un%20producto%20y/o%20servicio" className="text-sm text-primary hover:underline">Iniciar chat ahora</a>
                                </div>
                            </div>

                            <div className="flex items-start">
                                <Clock className="mr-4 h-6 w-6 text-primary shrink-0 mt-1" />
                                <div>
                                    <h3 className="text-lg font-bold text-white">Horario de Atención</h3>
                                    <p className="text-zinc-300">Lunes a Viernes: 09:00 - 18:30 <br /> Sábado: 09:30 - 14:00</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map Embed - Using Google Maps Embed API */}
                    <div className="h-[400px] lg:h-auto w-full bg-zinc-800 relative">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3300.9932841865093!2d-70.7119163242784!3d-34.172089373112065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x966344a4480bdc1d%3A0xab2a401dd1139852!2sSta.%20Gemita%20104%2C%202831548%20Rancagua%2C%20O&#39;Higgins!5e0!3m2!1ses!2scl!4v1769706857431!5m2!1ses!2scl"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="absolute inset-0"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
