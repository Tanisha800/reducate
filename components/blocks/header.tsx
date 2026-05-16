'use client'
import { cn } from "@/lib/utils"
import { motion, useScroll } from "framer-motion"
import Link from "next/link"
import React from "react"
import { Button } from '@/components/ui/button'
import { Menu, X, } from 'lucide-react'

const menuItems = [
    { name: 'About', href: '/about' },
    { name: 'Programs', href: '/programs' },
    { name: 'Testimonials', href: '/testimonials' },
]

export const HeroHeader = () => {
    const [menuState, setMenuState] = React.useState(false)
    const [scrolled, setScrolled] = React.useState(false)
    const { scrollYProgress } = useScroll()

    React.useEffect(() => {
        const unsubscribe = scrollYProgress.on('change', (latest) => {
            setScrolled(latest > 0.05)
        })
        return () => unsubscribe()
    }, [scrollYProgress])

    return (
        <header>
            <nav
                data-state={menuState && 'active'}
                className="group fixed top-0 z-50 w-full pt-4 font-sans"
            >

                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                    <div
                        className={cn(
                            "rounded-2xl border border-black/5 bg-white/95 backdrop-blur-xl shadow-md transition-all duration-300",
                            scrolled &&
                            "bg-white border-black/10 shadow-lg"
                        )}
                    >
                        <motion.div
                            key={1}
                            className={cn(
                                "relative px-6 py-4 duration-200",
                                scrolled && "lg:py-3"
                            )}
                        >
                            <div className="flex items-center justify-between lg:hidden">
                                <Link
                                    href="/"
                                    aria-label="home"
                                    className="flex items-center space-x-2"
                                >
                                    <Logo className="h-10 w-auto" />
                                </Link>

                                <button
                                    onClick={() => setMenuState(!menuState)}
                                    aria-label={menuState ? "Close Menu" : "Open Menu"}
                                    className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5"
                                >
                                    <Menu className="m-auto size-6 text-black duration-200 group-data-[state=active]:rotate-180 group-data-[state=active]:scale-0 group-data-[state=active]:opacity-0" />
                                    <X className="absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 text-black duration-200 group-data-[state=active]:rotate-0 group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100" />
                                </button>
                            </div>


                            <div className="hidden lg:flex lg:items-center lg:justify-between">

                                <div className="flex justify-start">
                                    <Link
                                        href="/"
                                        aria-label="home"
                                        className="flex items-center space-x-2"
                                    >
                                        <Logo className="h-10 w-auto" />
                                    </Link>
                                </div>


                                <div className="flex justify-center">
                                    <ul className="flex items-center gap-10 text-sm font-medium">
                                        {menuItems.map((item, index) => (
                                            <li key={index}>
                                                <Link
                                                    href={item.href}
                                                    className="block text-slate-600 transition-colors duration-200 hover:text-black"
                                                >
                                                    <span>{item.name}</span>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>


                                <div className="flex justify-end">
                                    <Button asChild className="bg-black text-white hover:bg-black/80 transition-colors duration-200 shadow-sm rounded-full px-6">
                                        <Link href="/join">
                                            Join Now
                                        </Link>
                                    </Button>
                                </div>
                            </div>

                            <div className="bg-white/95 backdrop-blur-xl group-data-[state=active]:block mt-4 hidden w-full rounded-2xl border border-black/10 p-6 shadow-xl lg:hidden">
                                <ul className="space-y-6 text-sm font-medium">
                                    {menuItems.map((item, index) => (
                                        <li key={index}>
                                            <Link
                                                href={item.href}
                                                className="block text-slate-600 duration-150 hover:text-black"
                                                onClick={() => setMenuState(false)}
                                            >
                                                <span>{item.name}</span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-8 flex flex-col space-y-3">
                                    <Button asChild className="w-full bg-black text-white hover:bg-black/80 transition-colors duration-200 rounded-full">
                                        <Link href="/join" onClick={() => setMenuState(false)}>
                                            <span>Join Now</span>
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </nav>
        </header>
    )
}

const Logo = ({ className }: { className?: string }) => {
    return (
        <img
            className={cn('h-10 w-auto', className)}
            src="https://jguni.in/images/logo.png"
            alt="Logo"
        />
    )
}