"use client"

import { motion } from "framer-motion"
import { Clock, TrendingUp, Mic2, HelpCircle, LayoutGrid, Zap } from "lucide-react"

const benefits = [
    {
        icon: Clock,
        title: "Respuestas 24/7",
        description: "Tus clientes no esperan. Tu negocio tampoco debería. Atención inmediata a cualquier hora."
    },
    {
        icon: TrendingUp,
        title: "Más leads, menos abandono",
        description: "Captura cada oportunidad. Convierte visitantes en clientes potenciales al instante."
    },
    {
        icon: Mic2,
        title: "Voz de marca consistente",
        description: "IA entrenada para hablar como tu mejor vendedor, manteniendo el tono y la personalidad."
    },
    {
        icon: HelpCircle,
        title: "FAQs automatizadas",
        description: "Resuelve el 80% de las consultas repetitivas sin intervención humana."
    },
    {
        icon: LayoutGrid,
        title: "Integración total",
        description: "Se conecta con tu CRM, calendario y herramientas actuales sin fricción."
    },
    {
        icon: Zap,
        title: "Optimización continua",
        description: "Tu agente aprende y mejora con cada conversación para vender más."
    }
]

export function Benefits() {
    return (
        <section id="benefits" className="py-20 bg-background relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-brand-black dark:text-white">
                        Por qué elegir IAgoAgent
                    </h2>
                    <p className="text-lg text-brand-black/60 dark:text-white/60 max-w-2xl mx-auto">
                        Potencia tu equipo comercial con tecnología que trabaja incansablemente.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="group relative bg-white dark:bg-white/5 p-8 rounded-2xl border border-black/5 dark:border-white/10 hover:border-brand-orange/50 dark:hover:border-brand-orange/50 transition-colors shadow-sm hover:shadow-xl dark:shadow-none"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />

                            <div className="relative z-10">
                                <div className="w-12 h-12 rounded-lg bg-brand-orange/10 flex items-center justify-center mb-6 group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300 text-brand-orange">
                                    <benefit.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-brand-black dark:text-white">
                                    {benefit.title}
                                </h3>
                                <p className="text-brand-black/60 dark:text-white/60 leading-relaxed">
                                    {benefit.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
