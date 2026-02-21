import Image from 'next/image';

export default function Footer() {
    return (
        <footer className="bg-[#111] text-white py-16 md:py-[100px] text-center">
            <div className="container-custom">
                <div className="flex flex-col items-center justify-center mb-10">
                    <Image src="/logo-white.webp" alt="DME Studio" width={240} height={64} className="h-16 md:h-20 w-auto object-contain opacity-80 mb-5" />
                    <div className="text-xs tracking-[2px] uppercase opacity-50">
                        DME Studio Inc.
                    </div>
                </div>
                <h2 className="font-serif text-4xl md:text-5xl mb-8">Let&apos;s build what&apos;s next.</h2>
                <div className="flex justify-center gap-8 mb-12">
                    <a href="mailto:jiackey.zhang@gmail.com" className="text-[#888] hover:text-white text-sm uppercase tracking-wider transition-colors">Email us</a>
                    <a href="/DME-Studio-Capabilities-Deck.pdf" download="DME_Studio_Capabilities_Deck.pdf" className="text-[#888] hover:text-white text-sm uppercase tracking-wider transition-colors">Capabilities Deck</a>
                </div>
                <p className="opacity-30 text-xs">&copy; 2026 DME Studio Inc. All rights reserved.</p>
            </div>
        </footer>
    );
}
