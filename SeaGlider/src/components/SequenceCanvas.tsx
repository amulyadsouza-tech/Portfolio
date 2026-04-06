"use client";
import React, { useRef, useEffect, useState } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";

interface SequenceCanvasProps {
    scrollYProgress: MotionValue<number>;
    frameCount: number;
}

export default function SequenceCanvas({ scrollYProgress, frameCount }: SequenceCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        // Preload all frames
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            let loadedCount = 0;

            for (let i = 1; i <= frameCount; i++) {
                const img = new Image();
                const frameNum = String(i).padStart(3, "0");
                img.src = `/portfolio2/ezgif-frame-${frameNum}.jpg`;

                await new Promise((resolve) => {
                    img.onload = () => {
                        loadedImages.push(img);
                        loadedCount++;
                        if (loadedCount === frameCount) {
                            setImages(loadedImages);
                            setLoaded(true);
                        }
                        resolve(null);
                    };
                    img.onerror = () => {
                        resolve(null); // fail silently for now, handle missing frames safely later
                    }
                });
            }
        };

        loadImages();
    }, [frameCount]);

    // Initial draw
    useEffect(() => {
        if (loaded && images.length > 0 && canvasRef.current) {
            renderFrame(0);
        }
    }, [loaded, images]);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!loaded || images.length === 0) return;

        // Map progress (0 to 1) to frame index (0 to frameCount - 1)
        const frameIndex = Math.min(
            frameCount - 1,
            Math.max(0, Math.floor(latest * frameCount))
        );

        renderFrame(frameIndex);
    });

    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];
        if (!img) return;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Calculate aspect ratio preservation
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;

        ctx.drawImage(
            img,
            0, 0, img.width, img.height,
            centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
        );
    };

    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current && loaded && images.length > 0) {
                renderFrame(Math.min(frameCount - 1, Math.floor(scrollYProgress.get() * frameCount)));
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [loaded, images]);

    return (
        <div className="w-full h-full absolute inset-0 -z-10 bg-ocean-deep flex items-center justify-center overflow-hidden">
            <canvas
                ref={canvasRef}
                width={1920}
                height={1080}
                className="w-full h-full object-cover"
            />

            {/* Subtle overlay gradient to blend edges */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_40%,_#050505_100%)] pointer-events-none" />

            {!loaded && (
                <div className="absolute inset-0 flex items-center justify-center bg-background z-10">
                    <p className="text-white/50 text-sm tracking-widest animate-pulse">INITIATING SENSORS...</p>
                </div>
            )}
        </div>
    );
}
