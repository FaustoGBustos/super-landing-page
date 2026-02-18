"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { motion } from "framer-motion"
import Link from "next/link"

const plans = [
    {
        name: "Starter",
        price: "299",
        description: "Negocios pequeños con muchas consultas repetitivas.",
        features: ["IAgoBot", "IAgoHelp"],
        popular: false,
        color: "border-black/5 dark:border-white/10"
    },
    {
        name: "Suit",
        price: "499",
        description: "Empresas en crecimiento con presencia digital activa.",
        features: ["IAgoBot", "IAgoHelp", "IAgoAgent", "IAgoWapp", "IAgoIMode", "IAgoStudio"],
        popular: true,
        color: "border-brand-orange shadow-2xl shadow-brand-orange/10 scale-105 z-10"
    },
    {
        name: "SuitPro",
        price: "699",
        description: "Empresas con atención multicanal y equipos comerciales.",
        features: [
            "Todo lo de Suit",
            "IAgoCreate",
            "IAgoVoice",
            "Setup personalizado",
            "Dashboards de métricas",
            "Soporte preferencial"
        ],
        popular: false,
        color: "border-black/5 dark:border-white/10"
    }
]

export function Pricing() {
    return (
        <section id="pricing" className="py-20 bg-background">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-brand-black dark:text-white">
                        Planes a tu medida
                    </h2>
                    <p className="text-lg text-brand-black/60 dark:text-white/60">
                        Escala tu atención al cliente sin escalar tus costos fijos.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-start">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={`relative bg-white dark:bg-[#0A0A0A] p-8 rounded-2xl border ${plan.color} flex flex-col`}
                        >
                            {plan.popular && (
                                <div className="absolute top-0 right-0 left-0 text-center -mt-4">
                                    <span className="bg-brand-orange text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full shadow-lg">
                                        Más popular
                                    </span>
                                </div>
                            )}

                            <div className="mb-8">
                                <h3 className="text-xl font-bold text-brand-black dark:text-white mb-2">{plan.name}</h3>
                                <div className="flex items-baseline gap-1 mb-4">
                                    <span className="text-sm font-semibold text-brand-black/60 dark:text-white/60">USD</span>
                                    <span className="text-4xl font-bold text-brand-black dark:text-white">{plan.price}</span>
                                    <span className="text-brand-black/60 dark:text-white/60">/mes</span>
                                </div>
                                <p className="text-sm text-brand-black/60 dark:text-white/60 dark:text-gray-400">
                                    {plan.description}
                                </p>
                            </div>

                            <ul className="space-y-4 mb-8 flex-1">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm text-brand-black/80 dark:text-white/80">
                                        <Check className="w-5 h-5 text-brand-blue shrink-0" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button
                                className={`w-full rounded-full ${plan.popular
                                        ? "bg-brand-blue hover:bg-brand-blue/90 text-white shadow-lg shadow-brand-blue/20"
                                        : "variant-outline border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5"
                                    }`}
                                variant={plan.popular ? "default" : "outline"}
                                asChild
                            >
                                <Link href="#contact">Comenzar ahora</Link>
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
