"use client"

import { motion } from "framer-motion"
import { CheckCircle2 } from "lucide-react"

const steps = [
    {
        title: "Auditoría",
        description: "Analizamos tus canales actuales y puntos de fricción."
    },
    {
        title: "Configuración",
        description: "Diseñamos los flujos de conversación y la personalidad de tu bot."
    },
    {
        title: "Integraciones",
        description: "Conectamos IAgoAgent con tu CRM, Calendario y ERP."
    },
    {
        title: "Entrenamiento",
        description: "Cargamos tu base de conocimiento para respuestas precisas."
    },
    {
        title: "Lanzamiento y Optimización",
        description: "Tu agente empieza a vender. Monitorizamos y mejoramos continuamente."
    }
]

export function Process() {
    return (
        <section id="process" className="py-20 relative">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-brand-black dark:text-white">
                        Cómo trabajamos
                    </h2>
                    <p className="text-lg text-brand-black/60 dark:text-white/60">
                        De cero a automatizado en 5 pasos simples.
                    </p>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-brand-orange via-brand-blue to-brand-electric-blue opacity-20"></div>

                    <div className="space-y-12">
                        {steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.2 }}
                                className={`relative flex flex-col md:flex-row gap-8 items-start md:items-center ${index % 2 === 0 ? "md:flex-row-reverse text-left md:text-right" : "text-left"
                                    }`}
                            >
                                {/* Dot */}
                                <div className="absolute left-0 md:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-background border-4 border-brand-blue z-10 flex items-center justify-center">
                                    <div className="w-2 h-2 rounded-full bg-brand-blue"></div>
                                </div>

                                <div className="flex-1 pl-12 md:pl-0 md:pr-12"></div> {/* Spacer for alignment */}

                                <div className={`flex-1 pl-12 md:pl-0 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                                    <div className="bg-white dark:bg-white/5 p-6 rounded-2xl border border-black/5 dark:border-white/10 shadow-sm hover:shadow-lg transition-shadow">
                                        <span className="text-brand-orange font-bold text-sm mb-2 block">Paso 0{index + 1}</span>
                                        <h3 className="text-xl font-bold text-brand-black dark:text-white mb-2">{step.title}</h3>
                                        <p className="text-brand-black/60 dark:text-white/60">{step.description}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
