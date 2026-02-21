"use client";
import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";
import { createNoise3D } from "simplex-noise";

export const WavyBackground = ({
    children,
    className,
    containerClassName,
    colors,
    waveWidth,
    backgroundFill,
    blur = 10,
    speed = "fast",
    waveOpacity = 0.4,
    fixed = false,
    ...props
}: {
    children?: any;
    className?: string;
    containerClassName?: string;
    colors?: string[];
    waveWidth?: number;
    backgroundFill?: string;
    blur?: number;
    speed?: "slow" | "fast";
    waveOpacity?: number;
    fixed?: boolean;
    [key: string]: any;
}) => {
    const noise = createNoise3D();
    let w: number,
        h: number,
        nt: number,
        i: number,
        x: number,
        ctx: any,
        canvas: any;
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(true);
    const [isScrolling, setIsScrolling] = useState(false);

    const getSpeed = () => {
        switch (speed) {
            case "slow":
                return 0.002;
            case "fast":
                return 0.004;
            default:
                return 0.003;
        }
    };

    const init = () => {
        canvas = canvasRef.current;
        ctx = canvas.getContext("2d", { alpha: false }); // Disable alpha for better performance

        // Use 50% resolution for better performance, add extra width for wave extension
        const scale = 0.5;
        const extraWidth = 100; // Extra pixels for wave extension
        w = ctx.canvas.width = (window.innerWidth + extraWidth) * scale;
        h = ctx.canvas.height = window.innerHeight * scale;

        // Apply blur via CSS instead of canvas filter for better performance
        nt = 0;

        let resizeTimeout: any;
        window.onresize = function () {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                w = ctx.canvas.width = (window.innerWidth + extraWidth) * scale;
                h = ctx.canvas.height = window.innerHeight * scale;
            }, 200);
        };
        render();
    };

    const waveColors = colors ?? [
        "#9557aeff",
        "#818cf8",
        "#c084fc",
        "#e879f9",
        "#22d3ee",
    ];
    const drawWave = (n: number) => {
        nt += getSpeed();
        // Vertical offsets to make waves overlap more in the center
        const waveOffsets = [0.45, 0.50, 0.55]; // Waves at 45%, 50%, 55% of height
        for (i = 0; i < n; i++) {
            ctx.beginPath();
            ctx.lineWidth = waveWidth || 35; // Wave thickness
            ctx.strokeStyle = waveColors[i % waveColors.length];
            // Extend waves beyond canvas edges for smoother appearance
            for (x = -50; x < w + 50; x += 15) { // Smaller step for smoother curves
                // Larger noise scale (700) = gentler, more spread out waves
                // Smaller amplitude (70) = less vertical movement
                var y = noise(x / 700, 0.15 * i, nt + i * 0.5) * 70;
                ctx.lineTo(x, y + h * waveOffsets[i % 3]);
            }
            ctx.stroke();
            ctx.closePath();
        }
    };

    let animationId: number;
    let frameCount = 0;
    const render = () => {
        // If fixed, we want it to animate even if "container" is not visible,
        // but maybe still respect scrolling pause for perf?
        // Actually if it's a fixed background, users expect it to be there.
        // Let's keep isScrolling pause for perf, but ignore isVisible if fixed.
        if ((!fixed && !isVisible) || isScrolling) {
            // Pause animation when not visible or during scroll
            animationId = requestAnimationFrame(render);
            return;
        }

        // Throttle to 30fps (skip every other frame)
        frameCount++;
        if (frameCount % 2 !== 0) {
            animationId = requestAnimationFrame(render);
            return;
        }

        // Default to paper color if not provided
        ctx.fillStyle = backgroundFill || "#e8e8e8ff";
        ctx.globalAlpha = 1.0; // Background should be fully opaque
        ctx.fillRect(0, 0, w, h);

        // Apply wave opacity only to the waves
        ctx.globalAlpha = waveOpacity || 0.5;

        // Draw waves - number of waves matches the colors array length
        drawWave(waveColors.length);

        animationId = requestAnimationFrame(render);
    };

    useEffect(() => {
        init();
        return () => {
            cancelAnimationFrame(animationId);
            window.onresize = null;
        };
    }, []);

    // Intersection Observer to pause rendering when not visible
    const isFixed = Boolean(fixed);
    useEffect(() => {
        if (!containerRef.current) return;
        // If fixed, we don't need to track visibility of the container
        if (isFixed) {
            setIsVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    setIsVisible(entry.isIntersecting);
                    if (entry.isIntersecting) {
                        render(); // Resume rendering
                    }
                });
            },
            { threshold: 0 }
        );

        observer.observe(containerRef.current);
        return () => observer.disconnect();
    }, [isFixed]);

    // Pause animation during scroll for better performance
    useEffect(() => {
        let scrollTimeout: NodeJS.Timeout;
        const handleScroll = () => {
            setIsScrolling(true);
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                setIsScrolling(false);
            }, 150);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', handleScroll);
            clearTimeout(scrollTimeout);
        };
    }, []);

    const [isSafari, setIsSafari] = useState(false);
    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

    useEffect(() => {
        // I'm sorry but i have got to support it on safari.
        setIsSafari(
            typeof window !== "undefined" &&
            navigator.userAgent.includes("Safari") &&
            !navigator.userAgent.includes("Chrome")
        );

        // Check for reduced motion preference
        if (typeof window !== "undefined") {
            const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
            setPrefersReducedMotion(mediaQuery.matches);
        }
    }, []);

    return (
        <div
            ref={containerRef}
            className={cn(
                "h-screen flex flex-col items-center justify-center overflow-hidden",
                containerClassName
            )}
        >
            <canvas
                className={fixed ? "fixed inset-0 z-0" : "absolute z-0"}
                ref={canvasRef}
                id="canvas"
                style={{
                    left: fixed ? 0 : '-50px',
                    right: fixed ? 0 : '-50px',
                    top: 0,
                    bottom: 0,
                    width: fixed ? '100vw' : 'calc(100% + 100px)',
                    height: '100%',
                    filter: `blur(${blur}px)`,
                }}
            ></canvas>
            <div className={cn("relative z-10", className)} {...props}>
                {children}
            </div>
        </div>
    );
};
