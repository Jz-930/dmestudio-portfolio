'use client';
import { motion } from 'framer-motion';
import { WavyBackground } from './ui/wavy-background';
import Image from 'next/image';

export default function Hero() {
    return (
        <header id="hero" className="scroll-mt-24">
            <WavyBackground
                className="container-custom max-w-[980px] flex flex-col justify-center h-full"
                containerClassName="min-h-[70vh] md:min-h-[80vh] h-auto py-12 md:py-20 relative"
                backgroundFill="#F1EFEC"
                waveOpacity={0.5}
                colors={['#EB6440', '#497174', '#D6E4E5', '#EFF5F5']}
                blur={10}
                speed="fast"
                fixed={true}
            >
                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <div className="text-small mb-5 text-[var(--color-accent)]">Selected Work / 2026</div>
                    <h1 className="font-serif text-[clamp(3rem,5.5vw,6rem)] leading-[1.05] mb-10 text-[var(--color-primary)]">
                        Visual Systems for <br /> <i>Growing Brands.</i>
                    </h1>
                    <p className="text-xl text-[var(--color-secondary)] max-w-[720px] font-light mb-12 border-l-2 border-[var(--color-primary)] pl-8 leading-[1.7]">
                        Film, photography, web & UX, and identity—built end-to-end. Designed to ship. Built to perform.
                        <br /><br />
                        <span className="text-[0.9em] text-[var(--color-primary)] font-medium">
                            Toronto / Markham · Serving teams across Canada · English / Mandarin
                        </span>
                    </p>
                </motion.div>
            </WavyBackground>
        </header >
    );
}
