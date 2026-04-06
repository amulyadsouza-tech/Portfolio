"use client";
import React, { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { portfolioData } from "@/data/portfolio";

export default function Navbar() {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() || 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            variants={{
                visible: { y: 0 },
                hidden: { y: "-100%" },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className={`fixed top-0 w-full z-50 flex items-center justify-between px-8 py-4 transition-all duration-300 ${scrolled ? "bg-black/80 backdrop-blur-md border-b border-white/5" : "bg-transparent"
                }`}
        >
            <div className="flex items-center gap-2">
                <span className="text-xl font-bold tracking-tight text-white/90 uppercase">{portfolioData.name}</span>
            </div>

            <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
                <li className="hover:text-white transition-colors cursor-pointer tracking-wide">System Thinking</li>
                <li className="hover:text-white transition-colors cursor-pointer tracking-wide">Capabilities</li>
                <li className="hover:text-white transition-colors cursor-pointer tracking-wide">Projects</li>
                <li className="hover:text-white transition-colors cursor-pointer tracking-wide">Mission</li>
                <li className="hover:text-white transition-colors cursor-pointer tracking-wide">Contact</li>
            </ul>

            <div>
                <a href={portfolioData.contact.resume} target="_blank" rel="noopener noreferrer" className="px-6 py-2 rounded-full text-sm font-semibold text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-colors backdrop-blur-md border-glow-blue relative overflow-hidden group no-underline inline-block">
                    <span className="relative z-10">View Resume</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-blue/20 to-primary-cyan/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </a>
            </div>
        </motion.nav>
    );
}
