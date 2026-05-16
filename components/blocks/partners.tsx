import React from 'react'
import { LogoCloud } from '../ui/logo-cloud-3'

const logos = [
    {
        src: "https://jguni.in/images/aventure.png",
        alt: "Nvidia Logo",
    },
    {
        src: "https://jguni.in/images/samy.png",
        alt: "Supabase Logo",
    },
    {
        src: "https://jguni.in/images/asian-african.png",
        alt: "OpenAI Logo",
    },
    {
        src: "https://jguni.in/images/virtual-height.png",
        alt: "Turso Logo",
    },
    {
        src: "https://jguni.in/images/ibm.png",
        alt: "Vercel Logo",
    },
    {
        src: "https://jguni.in/images/isro.png",
        alt: "GitHub Logo",
    },
    {
        src: "https://jguni.in/images/coding.png",
        alt: "Claude AI Logo",
    },
    {
        src: "https://jguni.in/images/yudiz.png",
        alt: "Clerk Logo",
    },
];

function Partners() {
    return (
        <section className="relative mx-auto max-w-7xl p-20">
            <h2 className="mb-5 text-center font-medium text-foreground text-xl tracking-tight md:text-3xl">

                <span className="font-semibold text-slate-700 text-5xl">Our Partners</span>
            </h2>
            <div className="mx-auto my-5 h-px max-w-sm bg-border [mask-image:linear-gradient(to_right,transparent,indigo,transparent)]" />

            <LogoCloud logos={logos} />

            <div className="mt-5 h-px bg-border [mask-image:linear-gradient(to_right,transparent,black,transparent)]" />
        </section>
    )
}

export default Partners