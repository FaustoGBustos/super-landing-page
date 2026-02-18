"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { motion, useScroll, useMotionValueEvent } from "framer-motion"

export function Navbar() {
    const [isScrolled, setIsScrolled] = React.useState(false)
    const { scrollY } = useScroll()

    useMotionValueEvent(scrollY, "change", (latest) => {
        setIsScrolled(latest > 50)
    })

    return (
        <motion.nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? "bg-white/80 dark:bg-brand-black/80 backdrop-blur-md shadow-sm border-b border-black/5 dark:border-white/10 py-3"
                : "bg-transparent py-5"
                }`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                <Link href="/" className="relative z-10">
                    {/* Logo container - Ensuring it's large and prominent */}
                    <div className="relative w-40 h-12 md:w-48 md:h-14">
                        <Image
                            src="/logo.png"
                            alt="IAgoAgent Logo"
                            fill
                            className="object-contain object-left"
                            priority
                        />
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    <Link href="#features" className="text-sm font-medium hover:text-brand-orange transition-colors">
                        Servicios
                    </Link>
                    <Link href="#process" className="text-sm font-medium hover:text-brand-orange transition-colors">
                        Cómo funciona
                    </Link>
                    <Link href="#pricing" className="text-sm font-medium hover:text-brand-orange transition-colors">
                        Precios
                    </Link>
                    <Link href="#contact" className="text-sm font-medium hover:text-brand-orange transition-colors">
                        Contacto
                    </Link>

                    <div className="flex items-center gap-4 pl-4 border-l border-black/10 dark:border-white/10">
                        <ThemeToggle />
                        <Link
                            href="https://api.leadconnectorhq.com/widget/booking/Mx12NatVBOAvoWOHbpbd"
                            target="_blank"
                            className="bg-brand-orange hover:bg-brand-orange/90 text-white px-5 py-2.5 rounded-full text-sm font-bold transition-all transform hover:scale-105 shadow-lg shadow-brand-orange/20 inline-flex items-center gap-2 whitespace-nowrap"
                        >
                            Agendar demo
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                        </Link>
                    </div>
                </div>

                {/* Mobile Menu Toggle (Placeholder for now) */}
                <div className="md:hidden flex items-center gap-4">
                    <ThemeToggle />
                    <button className="p-2 text-brand-black dark:text-white">
                        <span className="sr-only">Menu</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
                    </button>
                </div>
            </div>
        </motion.nav>
    )
}
