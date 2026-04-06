"use client";
import React, { useRef } from "react";
import { useScroll, motion, useTransform } from "framer-motion";
import SequenceCanvas from "@/components/SequenceCanvas";
import { portfolioData } from "@/data/portfolio";

export default function Home() {
    const containerRef = useRef<HTMLDivElement>(null);

    // We use scrollYProgress across the entire 500vh container
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Fade Opacities & Transforms based on scroll percentages

    // SECTION 1: HERO (0% - 15%)
    const heroOpacity = useTransform(scrollYProgress, [0, 0.05, 0.12, 0.15], [1, 1, 0, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.12], [0, -50]);
    const heroZIndex = useTransform(scrollYProgress, [0, 0.15], [10, 0]);
    const heroVisibility = useTransform(scrollYProgress, (p) => (p < 0.15 ? "visible" : "hidden"));

    // SECTION 2: ABOUT / SYSTEM THINKING (15% - 40%) - Left
    const aboutOpacity = useTransform(scrollYProgress, [0.15, 0.2, 0.35, 0.4], [0, 1, 1, 0]);
    const aboutY = useTransform(scrollYProgress, [0.15, 0.2, 0.35, 0.4], [50, 0, 0, -50]);
    const aboutZIndex = useTransform(scrollYProgress, [0.15, 0.2, 0.35, 0.4], [0, 10, 10, 0]);
    const aboutVisibility = useTransform(scrollYProgress, (p) => (p >= 0.15 && p < 0.4 ? "visible" : "hidden"));

    // SECTION 3: SKILLS (40% - 65%) - Right
    const skillsOpacity = useTransform(scrollYProgress, [0.4, 0.45, 0.6, 0.65], [0, 1, 1, 0]);
    const skillsY = useTransform(scrollYProgress, [0.4, 0.45, 0.6, 0.65], [50, 0, 0, -50]);
    const skillsZIndex = useTransform(scrollYProgress, [0.4, 0.45, 0.6, 0.65], [0, 10, 10, 0]);
    const skillsVisibility = useTransform(scrollYProgress, (p) => (p >= 0.4 && p < 0.65 ? "visible" : "hidden"));

    // SECTION 4: PROJECTS (65% - 85%) - Left
    const projectsOpacity = useTransform(scrollYProgress, [0.65, 0.7, 0.8, 0.85], [0, 1, 1, 0]);
    const projectsY = useTransform(scrollYProgress, [0.65, 0.7, 0.8, 0.85], [50, 0, 0, -50]);
    const projectsZIndex = useTransform(scrollYProgress, [0.65, 0.7, 0.8, 0.85], [0, 10, 10, 0]);
    const projectsVisibility = useTransform(scrollYProgress, (p) => (p >= 0.65 && p < 0.85 ? "visible" : "hidden"));

    // SECTION 5: VISION (85% - 92%) - Right
    const visionOpacity = useTransform(scrollYProgress, [0.85, 0.88, 0.9, 0.92], [0, 1, 1, 0]);
    const visionY = useTransform(scrollYProgress, [0.85, 0.88, 0.9, 0.92], [50, 0, 0, -50]);
    const visionZIndex = useTransform(scrollYProgress, [0.85, 0.88, 0.9, 0.92], [0, 10, 10, 0]);
    const visionVisibility = useTransform(scrollYProgress, (p) => (p >= 0.85 && p < 0.92 ? "visible" : "hidden"));

    // SECTION 6: FINAL CTA (92% - 100%) - Center
    const ctaOpacity = useTransform(scrollYProgress, [0.92, 0.95, 1], [0, 1, 1]);
    const ctaY = useTransform(scrollYProgress, [0.92, 0.95, 1], [50, 0, 0]);
    const ctaZIndex = useTransform(scrollYProgress, [0.92, 1], [0, 20]);
    const ctaVisibility = useTransform(scrollYProgress, (p) => (p >= 0.92 ? "visible" : "hidden"));

    return (
        <main ref={containerRef} className="relative w-full h-[600vh] bg-background selection:bg-primary-cyan/30">
            <div className="sticky top-0 w-full h-screen overflow-hidden">
                {/* Canvas Background */}
                <SequenceCanvas scrollYProgress={scrollYProgress} frameCount={240} />

                {/* Narrative Overlays - pointer-events-none */}

                {/* SECTION 1: HERO */}
                <motion.div
                    style={{ opacity: heroOpacity, y: heroY, zIndex: heroZIndex, visibility: heroVisibility }}
                    className="absolute inset-0 flex flex-col items-center justify-end pb-32 text-center px-6 pointer-events-none"
                >
                    <motion.h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-br from-white to-white/70">
                        {portfolioData.name}
                    </motion.h1>
                    <p className="text-xl md:text-2xl text-white/60 mb-3 tracking-wide font-medium">{portfolioData.headline}</p>
                    <p className="text-sm md:text-base text-primary-cyan/80 uppercase tracking-[0.2em] font-semibold">{portfolioData.supportingLine}</p>
                </motion.div>

                {/* SECTION 2: ABOUT / SYSTEM THINKING */}
                <motion.div
                    style={{ opacity: aboutOpacity, y: aboutY, zIndex: aboutZIndex, visibility: aboutVisibility }}
                    className="absolute inset-y-0 left-0 flex flex-col justify-center px-8 md:px-24 w-full md:w-1/2 pointer-events-none"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">{portfolioData.about.title}</h2>
                    <div className="space-y-6 text-white/70 font-medium">
                        {portfolioData.about.subcopy.map((paragraph, index) => (
                            <React.Fragment key={index}>
                                <p className="text-lg">{paragraph}</p>
                                {index === 0 && <div className="h-px w-12 bg-primary-cyan/50" />}
                            </React.Fragment>
                        ))}
                    </div>
                </motion.div>

                {/* SECTION 3: SKILLS */}
                <motion.div
                    style={{ opacity: skillsOpacity, y: skillsY, zIndex: skillsZIndex, visibility: skillsVisibility }}
                    className="absolute inset-y-0 right-0 flex flex-col justify-center items-end px-8 md:px-24 w-full md:w-[60%] pointer-events-none text-right"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8 text-glow-cyan text-white">{portfolioData.skills.title}</h2>
                    <div className="space-y-6 text-white/70 w-full max-w-xl">
                        {portfolioData.skills.categories.map((category, index) => (
                            <React.Fragment key={index}>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2 tracking-wide text-glow-cyan">{category.name}</h3>
                                    <p className="text-lg">{category.details}</p>
                                </div>
                                {index < portfolioData.skills.categories.length - 1 && <div className="h-px w-full bg-white/10" />}
                            </React.Fragment>
                        ))}
                    </div>
                </motion.div>

                {/* SECTION 4: PROJECTS */}
                <motion.div
                    style={{ opacity: projectsOpacity, y: projectsY, zIndex: projectsZIndex, visibility: projectsVisibility }}
                    className="absolute inset-y-0 left-0 flex flex-col justify-center px-8 md:px-24 w-full md:w-[60%] pointer-events-none"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">{portfolioData.projects.title}</h2>
                    <div className="space-y-8 text-white/70 border-l-2 border-primary-blue pl-6 relative">
                        <div className="absolute -left-[5px] top-0 w-2 h-2 rounded-full border border-primary-cyan bg-background" />
                        <div className="absolute -left-[5px] bottom-0 w-2 h-2 rounded-full border border-primary-cyan bg-background" />

                        {portfolioData.projects.list.map((project, index) => (
                            <div key={index}>
                                <h3 className="text-xl font-bold text-white mb-2">{project.name}</h3>
                                <p className="text-lg">{project.description}</p>
                                {project.focus && <p className="text-base text-primary-cyan/80 mt-1">{project.focus}</p>}
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* SECTION 5: VISION / DEFENSE ALIGNMENT */}
                <motion.div
                    style={{ opacity: visionOpacity, y: visionY, zIndex: visionZIndex, visibility: visionVisibility }}
                    className="absolute inset-y-0 right-0 flex flex-col justify-center items-end px-8 md:px-24 w-full md:w-1/2 pointer-events-none text-right"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-glow-cyan text-white">{portfolioData.vision.title}</h2>
                    <ul className="space-y-4 text-white/70 list-none font-medium">
                        {portfolioData.vision.subcopy.map((item, index) => (
                            <li key={index} className={`text-lg ${index === 2 ? 'text-white' : ''}`}>
                                {item}
                            </li>
                        ))}
                    </ul>
                </motion.div>

                {/* SECTION 6: FINAL CTA */}
                <motion.div
                    style={{ opacity: ctaOpacity, y: ctaY, zIndex: ctaZIndex, visibility: ctaVisibility }}
                    className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-auto"
                >
                    <h2 className="text-5xl md:text-6xl font-bold tracking-tight mb-4">{portfolioData.finalCTA.title}</h2>
                    <p className="text-xl text-white/60 mb-10 max-w-xl mx-auto font-medium">{portfolioData.finalCTA.subheadline}</p>

                    <div className="flex flex-col sm:flex-row gap-6 items-center mb-16">
                        <a href={portfolioData.contact.email} className="px-8 py-4 rounded-full text-lg font-semibold text-background bg-white hover:bg-white/90 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)] no-underline">
                            Contact Me
                        </a>
                        <a href={portfolioData.contact.resume} target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full border border-white/20 text-lg font-semibold text-white bg-transparent hover:bg-white/5 transition-colors group relative overflow-hidden no-underline">
                            <span className="relative z-10">View Resume</span>
                        </a>
                        <a href={portfolioData.contact.github} target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full border border-white/20 text-lg font-semibold text-primary-cyan border-glow-blue bg-transparent hover:bg-primary-cyan/10 transition-colors group relative overflow-hidden no-underline">
                            <span className="relative z-10 text-glow-cyan">Explore Work</span>
                        </a>
                    </div>

                    <div className="flex gap-8 text-white/40 text-sm font-semibold tracking-wider font-mono">
                        <a href={portfolioData.contact.email} className="hover:text-white transition-colors cursor-pointer">EMAIL</a>
                        <a href={portfolioData.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors cursor-pointer">LINKEDIN</a>
                        <a href={portfolioData.contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors cursor-pointer">GITHUB</a>
                    </div>
                </motion.div>
            </div>
        </main>
    );
}
