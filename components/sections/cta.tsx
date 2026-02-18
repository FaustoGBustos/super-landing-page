"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function CTA() {
    return (
        <section className="py-24 relative overflow-hidden flex items-center justify-center">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-brand-black dark:bg-[#050505]">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-blue/20 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-brand-orange/10 rounded-full blur-[100px] mix-blend-screen"></div>
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl md:text-6xl font-bold text-white mb-6"
                >
                    Convertí chats en ingresos.
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-xl text-white/70 max-w-2xl mx-auto mb-10"
                >
                    No dejes que tus leads se enfríen. Automatiza hoy.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-col sm:flex-row justify-center gap-4"
                >
                    <Button size="lg" className="rounded-full text-base bg-white text-brand-black hover:bg-white/90 shadow-xl shadow-white/10" asChild>
                        <Link href="https://api.leadconnectorhq.com/widget/booking/Mx12NatVBOAvoWOHbpbd" target="_blank">
                            Agendar demo
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                    <Button size="lg" variant="outline" className="rounded-full text-base border-white/20 text-white hover:bg-white/10" asChild>
                        <Link href="#contact">
                            Contactanos
                        </Link>
                    </Button>
                </motion.div>
            </div>
        </section>
    )
}
