"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Link from "next/link"

const services = [
    {
        title: "IAgoBot",
        description: "Asistente conversacional con IA en web y redes sociales.",
        color: "from-brand-blue to-brand-deep-blue"
    },
    {
        title: "IAgoHelp",
        description: "Micrositio de ayuda con FAQs cargadas manualmente.",
        color: "from-brand-orange to-red-500"
    },
    {
        title: "IAgoAgent",
        description: "Automatiza acciones fuera de la conversación (citas, videollamadas).",
        color: "from-brand-deep-blue to-purple-600"
    },
    {
        title: "IAgoWapp",
        description: "Automatización de WhatsApp Empresa. Ventas y soporte 24/7.",
        color: "from-green-500 to-emerald-700"
    },
    {
        title: "IAgoIMode",
        description: "Moderación automática de comentarios en Facebook e Instagram.",
        color: "from-pink-500 to-rose-600"
    },
    {
        title: "IAgoStudio",
        description: "CRM con integración de todas las herramientas IAgo.",
        color: "from-brand-black to-gray-800"
    },
    {
        title: "IAgoCreate",
        description: "Campañas de WhatsApp con segmentación y ofertas automáticas.",
        color: "from-cyan-500 to-blue-600"
    },
    {
        title: "IAgoVoice",
        description: "Agente telefónico con IA para llamadas entrantes.",
        color: "from-violet-500 to-purple-700"
    }
]

export function Services() {
    return (
        <section id="services" className="py-20 bg-gray-50 dark:bg-[#050505]">
            <div className="container mx-auto px-4 md:px-6">
                <div className="mb-16">
                    <span className="text-brand-orange font-bold tracking-wider text-sm uppercase mb-2 block">
                        Nuestra Suite
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-brand-black dark:text-white max-w-2xl">
                        Soluciones integrales para cada punto de contacto
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            className="group relative bg-white dark:bg-[#0A0A0A] p-6 rounded-2xl shadow-sm border border-black/5 dark:border-white/5 hover:border-transparent transition-all h-full flex flex-col justify-between overflow-hidden"
                        >
                            {/* Hover Gradient Border Effect */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 -z-10`} />
                            <div className="absolute inset-[1px] bg-white dark:bg-[#0A0A0A] rounded-[15px] -z-10" />

                            <div>
                                <h3 className="text-xl font-bold mb-3 text-brand-black dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-brand-black group-hover:to-brand-black dark:group-hover:from-white dark:group-hover:to-white transition-all">
                                    {service.title}
                                </h3>
                                <p className="text-sm text-brand-black/60 dark:text-white/60 mb-6 group-hover:text-brand-black/80 dark:group-hover:text-white/80 transition-colors">
                                    {service.description}
                                </p>
                            </div>

                            <div className="flex items-center justify-between mt-auto">
                                <span className="text-xs font-bold uppercase tracking-wider text-brand-black/40 dark:text-white/40 group-hover:text-brand-orange transition-colors">Ver más</span>
                                <div className="w-8 h-8 rounded-full bg-black/5 dark:bg-white/5 flex items-center justify-center group-hover:bg-brand-orange group-hover:text-white transition-all">
                                    <ArrowUpRight className="w-4 h-4" />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
