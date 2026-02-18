import Link from "next/link"
import Image from "next/image"

export function Footer() {
    return (
        <footer className="bg-background border-t border-black/5 dark:border-white/10 py-12">
            <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-2">
                    <div className="relative w-32 h-10">
                        <Image
                            src="/logo.png"
                            alt="IAgoAgent Logo"
                            fill
                            className="object-contain object-left"
                        />
                    </div>
                    <span className="text-sm text-brand-black/60 dark:text-white/60">© 2026</span>
                </div>

                <nav className="flex gap-6">
                    <Link href="#" className="text-sm text-brand-black/60 dark:text-white/60 hover:text-brand-orange transition-colors">Privacidad</Link>
                    <Link href="#" className="text-sm text-brand-black/60 dark:text-white/60 hover:text-brand-orange transition-colors">Términos</Link>
                    <Link href="#" className="text-sm text-brand-black/60 dark:text-white/60 hover:text-brand-orange transition-colors">Soporte</Link>
                </nav>
            </div>
        </footer>
    )
}
