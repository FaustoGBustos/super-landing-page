"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle2, MessageSquare } from "lucide-react"
import Link from "next/link"

export function Hero() {
    return (
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
                <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen opacity-50 animate-blob"></div>
                <div className="absolute  top-[20%] left-[-10%] w-[600px] h-[600px] bg-brand-blue/10 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen opacity-50 animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-[-10%] right-[20%] w-[600px] h-[600px] bg-brand-deep-blue/10 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen opacity-50 animate-blob animation-delay-4000"></div>
            </div>

            <div className="container mx-auto px-4 md:px-6 flex flex-col items-center text-center">

                {/* Status Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/50 dark:bg-white/5 border border-black/5 dark:border-white/10 backdrop-blur-sm mb-8"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    <span className="text-xs font-medium text-brand-black/70 dark:text-white/70">Activo 24/7 • Respondiendo &lt; 2s</span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-brand-black dark:text-white mb-6 max-w-4xl text-balance"
                >
                    IAgoAgent. <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-brand-electric-blue">
                        Automatización que vende.
                    </span>
                </motion.h1>

                {/* Subheadline */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="text-lg md:text-xl text-brand-black/60 dark:text-white/60 max-w-2xl mb-10 text-balance leading-relaxed"
                >
                    Respuestas instantáneas, captura de leads y flujos de venta en todos tus canales — sin caos.
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
                >
                    <Button size="lg" className="rounded-full text-base" asChild>
                        <Link href="https://api.leadconnectorhq.com/widget/booking/Mx12NatVBOAvoWOHbpbd" target="_blank">
                            Agendar demo
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                    <Button variant="outline" size="lg" className="rounded-full text-base border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/5" asChild>
                        <Link href="#how-it-works">
                            Ver cómo funciona
                        </Link>
                    </Button>
                </motion.div>

                {/* Abstract Abstract UI Representation - Immersive Part */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="relative mt-20 w-full max-w-5xl"
                >
                    <div className="relative rounded-2xl border border-black/5 dark:border-white/10 bg-white/40 dark:bg-white/5 backdrop-blur-xl shadow-2xl p-4 md:p-8 overflow-hidden">

                        {/* Chat UI Mockup */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            <div className="flex flex-col gap-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-white/10 flex items-center justify-center shrink-0">
                                        <span className="text-xs">👤</span>
                                    </div>
                                    <div className="bg-white dark:bg-white/10 p-3 rounded-2xl rounded-tl-sm shadow-sm text-sm">
                                        Hola, quiero información sobre sus servicios de IA.
                                    </div>
                                </div>
                                <div className="flex items-start gap-4 flex-row-reverse">
                                    <div className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center shrink-0">
                                        <MessageSquare className="w-4 h-4 text-white" />
                                    </div>
                                    <div className="bg-brand-blue/10 dark:bg-brand-blue/20 p-3 rounded-2xl rounded-tr-sm text-sm text-brand-black dark:text-white">
                                        <span className="font-semibold block mb-1 text-brand-blue dark:text-brand-blue">IAgoBot</span>
                                        ¡Hola! 👋 Claro que sí. Ayudamos a empresas a automatizar ventas y soporte 24/7. ¿Te gustaría ver una demo rápida?
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-white/10 flex items-center justify-center shrink-0">
                                        <span className="text-xs">👤</span>
                                    </div>
                                    <div className="bg-white dark:bg-white/10 p-3 rounded-2xl rounded-tl-sm shadow-sm text-sm">
                                        Sí, me interesa ver los precios primero.
                                    </div>
                                </div>
                            </div>

                            <div className="hidden md:block relative h-full min-h-[300px] w-full">
                                {/* Abstract dashboard elements */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[300px]">
                                    <div className="bg-white dark:bg-[#0A0A0A] rounded-xl shadow-lg border border-black/5 dark:border-white/5 p-4 space-y-3">
                                        <div className="flex items-center justify-between mb-2">
                                            <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Leads Hoy</h4>
                                            <span className="text-green-500 text-xs font-bold">+124%</span>
                                        </div>
                                        <div className="text-3xl font-bold">42</div>
                                        <div className="h-2 bg-gray-100 dark:bg-white/5 rounded-full overflow-hidden">
                                            <div className="h-full bg-brand-orange w-[70%]"></div>
                                        </div>
                                        <div className="pt-2 flex items-center gap-2 text-xs text-gray-400">
                                            <CheckCircle2 className="w-3 h-3 text-brand-blue" />
                                            <span>5 Cierres automáticos</span>
                                        </div>
                                    </div>

                                    {/* Floating elements */}
                                    <motion.div
                                        animate={{ y: [0, -10, 0] }}
                                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                                        className="absolute -right-12 -top-12 bg-white dark:bg-[#0A0A0A] p-3 rounded-lg shadow-lg border border-black/5 dark:border-white/5 flex items-center gap-2"
                                    >
                                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                        <span className="text-xs font-medium">WhatsApp Conectado</span>
                                    </motion.div>
                                    <motion.div
                                        animate={{ y: [0, 10, 0] }}
                                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                                        className="absolute -left-12 -bottom-4 bg-white dark:bg-[#0A0A0A] p-3 rounded-lg shadow-lg border border-black/5 dark:border-white/5 flex items-center gap-2"
                                    >
                                        <div className="w-2 h-2 rounded-full bg-brand-blue"></div>
                                        <span className="text-xs font-medium">Instagram Activo</span>
                                    </motion.div>
                                </div>
                            </div>
                        </div>

                    </div>
                </motion.div>

            </div>
        </section>
    )
}
