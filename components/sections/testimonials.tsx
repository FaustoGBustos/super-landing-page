"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

const testimonials = [
    {
        name: "Carlos Rodríguez",
        role: "CEO, TechSolutions",
        content: "Desde que implementamos IAgoBot, nuestras ventas aumentaron un 40% en el primer mes. La capacidad de respuesta inmediata es increíble.",
        rating: 5
    },
    {
        name: "Ana Martínez",
        role: "Marketing Manager, EcomStore",
        content: "La integración con WhatsApp fue perfecta. Ahora atendemos a cientos de clientes simultáneamente sin aumentar el equipo de soporte.",
        rating: 5
    },
    {
        name: "Javier López",
        role: "Fundador, StartUp X",
        content: "Lo mejor es la consistencia. El tono de la marca se respeta siempre, y las FAQs automatizadas nos ahorran horas cada día.",
        rating: 5
    }
]

export function Testimonials() {
    return (
        <section className="py-20 bg-brand-black text-white relative overflow-hidden">
            {/* Abstract Background */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-blue/10 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">
                        Resultados que hablan
                    </h2>
                    <p className="text-lg text-white/60 max-w-2xl mx-auto">
                        Empresas que ya automatizan su crecimiento con nosotros.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-sm"
                        >
                            <div className="flex gap-1 mb-4">
                                {[...Array(t.rating)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 text-brand-orange fill-brand-orange" />
                                ))}
                            </div>
                            <p className="text-lg mb-6 leading-relaxed italic opacity-90">"{t.content}"</p>
                            <div>
                                <div className="font-bold">{t.name}</div>
                                <div className="text-sm opacity-60">{t.role}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
