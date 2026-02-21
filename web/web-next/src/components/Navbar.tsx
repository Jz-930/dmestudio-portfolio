'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    setScrolled(window.scrollY > 50);
                    ticking = false;
                });
                ticking = true;
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Motion', href: '#motion' },
        { name: 'Photography', href: '#stills' },
        { name: 'Web & UX', href: '#interface' },
        { name: 'Branding', href: '#identity' },
    ];

    return (
        <>
            {/* Desktop Navbar */}
            <nav
                className={`hidden md:block fixed top-0 left-0 right-0 z-50 transition-all duration-500
        ${scrolled ? 'bg-white/70 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-10'}
        `}
            >
                <div
                    className={`absolute inset-0 -z-10 transition-opacity duration-500
            ${scrolled ? 'opacity-100' : 'opacity-0'}
            bg-gradient-to-b from-white/90 to-white/50
            `}
                ></div>

                <div className="container-custom flex justify-between items-center relative">
                    <Link
                        href="#hero"
                        className="cursor-pointer"
                        onClick={(e) => {
                            e.preventDefault();
                            document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                    >
                        <Image src="/logo-black.webp" alt="DME Studio" width={400} height={104} className="h-20 md:h-24 w-auto object-contain -ml-2" priority />
                    </Link>

                    <div className="flex gap-8 items-center">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm uppercase tracking-wider text-[var(--color-secondary)] hover:text-[var(--color-primary)] transition-colors font-medium"
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                                }}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <a href="mailto:jiackey.zhang@gmail.com" className="ml-4 text-sm border-b border-[var(--color-primary)] pb-[2px] text-[var(--color-primary)] hover:opacity-70 transition-opacity">
                            CONTACT
                        </a>
                    </div>
                </div>
            </nav>

            {/* Mobile Navbar */}
            <nav className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white shadow-sm">
                <div className="flex justify-between items-center px-5 py-4">
                    <Link
                        href="#hero"
                        className="cursor-pointer"
                        onClick={(e) => {
                            e.preventDefault();
                            document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
                        }}
                    >
                        <Image src="/logo-black.webp" alt="DME Studio" width={320} height={80} className="h-16 md:h-20 w-auto object-contain -ml-2" priority />
                    </Link>

                    <button
                        onClick={() => document.getElementById('mobile-menu')?.classList.toggle('hidden')}
                        className="text-sm font-bold px-3 py-2 text-[var(--color-primary)]"
                    >
                        MENU
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <div id="mobile-menu" className="hidden fixed inset-0 bg-white z-[100] flex flex-col justify-center items-center text-center">
                <button
                    onClick={() => document.getElementById('mobile-menu')?.classList.add('hidden')}
                    className="absolute top-10 right-8 text-sm font-bold p-4 text-[var(--color-primary)]"
                >
                    CLOSE
                </button>
                <div className="flex flex-col gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-xl uppercase tracking-widest font-serif text-[var(--color-primary)]"
                            onClick={() => {
                                document.getElementById('mobile-menu')?.classList.add('hidden');
                                document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a href="mailto:jiackey.zhang@gmail.com" className="text-sm uppercase tracking-wider text-[var(--color-secondary)] border-b border-[var(--color-secondary)] pb-1 mt-8 inline-block">
                        Contact
                    </a>
                </div>
            </div>
        </>
    );
}
