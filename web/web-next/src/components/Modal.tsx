'use client';
import { useEffect, useState, useCallback, useRef } from 'react';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    desc: string;
    type: 'video' | 'image' | null;
    src: string;
    slides?: string[];
}

export default function Modal({ isOpen, onClose, title, desc, type, src, slides }: Props) {
    const [currentIndex, setCurrentIndex] = useState(0);

    // Determine content to show
    const isGallery = type === 'image' && slides && slides.length > 0;
    const activeSrc = isGallery ? slides![currentIndex] : src;

    // Reset index when modal opens and control body scroll
    useEffect(() => {
        if (isOpen) {
            setCurrentIndex(0);
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    const handlePrev = useCallback((e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (!isGallery) return;
        setCurrentIndex((prev) => (prev - 1 + slides!.length) % slides!.length);
    }, [isGallery, slides]);

    const handleNext = useCallback((e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (!isGallery) return;
        setCurrentIndex((prev) => (prev + 1) % slides!.length);
    }, [isGallery, slides]);

    useEffect(() => {
        const handleKeys = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
            if (isGallery) {
                if (e.key === 'ArrowLeft') handlePrev();
                if (e.key === 'ArrowRight') handleNext();
            }
        };
        if (isOpen) {
            window.addEventListener('keydown', handleKeys);
        }
        return () => window.removeEventListener('keydown', handleKeys);
    }, [isOpen, onClose, isGallery, handlePrev, handleNext]);

    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const thumbnailsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        if (isOpen && isGallery && scrollContainerRef.current) {
            const activeThumb = thumbnailsRef.current[currentIndex];
            if (activeThumb) {
                activeThumb.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest',
                    inline: 'center'
                });
            }
        }
    }, [currentIndex, isOpen, isGallery]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 bg-white/98 z-[1000] flex justify-center items-center transition-opacity duration-300 opacity-100"
            onClick={onClose}
        >
            <div className="w-[90%] max-w-[1200px] text-center relative flex flex-col items-center h-screen max-h-screen py-8" onClick={e => e.stopPropagation()}>
                <div className="w-full flex justify-end pb-2 z-50">
                    <div className="text-2xl cursor-pointer text-black hover:opacity-60 transition-opacity p-2" onClick={onClose}>✕ Close</div>
                </div>

                <div className={`w-full flex-1 flex justify-center items-center shadow-2xl mb-4 relative group overflow-hidden ${type === 'video' ? 'bg-black min-h-[50vh]' : 'bg-transparent shadow-none'}`}>
                    {type === 'video' ? (
                        <iframe src={activeSrc} frameBorder="0" allow="autoplay" className="w-full h-full" />
                    ) : (
                        <div className="relative w-full h-full flex items-center justify-center">
                            <img src={activeSrc} className="w-auto h-auto max-w-full max-h-full object-contain" loading="eager" decoding="async" />
                            {/* Navigation Buttons */}
                            {isGallery && slides!.length > 1 && (
                                <>
                                    <button
                                        onClick={handlePrev}
                                        className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 text-4xl text-white mix-blend-difference hover:opacity-70 transition-opacity p-2"
                                    >
                                        &#8249;
                                    </button>
                                    <button
                                        onClick={handleNext}
                                        className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 text-4xl text-white mix-blend-difference hover:opacity-70 transition-opacity p-2"
                                    >
                                        &#8250;
                                    </button>
                                    {/* Counter */}
                                    <div className="absolute bottom-4 left-0 right-0 text-center text-sm text-white/80 bg-black/20 backdrop-blur-sm w-fit mx-auto px-3 py-1 rounded-full tracking-widest">
                                        {currentIndex + 1} / {slides!.length}
                                    </div>
                                </>
                            )}
                        </div>
                    )}
                </div>

                <div className="w-full shrink-0 flex flex-col items-center gap-4">
                    <div className="text-center">
                        <h3 className="text-[1.5rem] font-serif text-black">{title}</h3>
                        <p className="text-[#777] text-[0.9rem] uppercase tracking-[1px]">{desc}</p>
                    </div>

                    {/* Thumbnail Strip */}
                    {isGallery && slides!.length > 1 && (
                        <div className="w-full max-w-[800px] h-20 relative">
                            <div
                                ref={scrollContainerRef}
                                className="w-full h-full overflow-x-auto flex gap-2 px-4 items-center scrollbar-hide snap-x"
                                style={{ scrollBehavior: 'smooth' }}
                            >
                                {slides!.map((slide, index) => (
                                    <div
                                        key={index}
                                        ref={el => { thumbnailsRef.current[index] = el }}
                                        onClick={() => setCurrentIndex(index)}
                                        className={`shrink-0 h-16 w-24 relative cursor-pointer transition-all duration-300 rounded-md overflow-hidden snap-center ${currentIndex === index
                                            ? 'ring-2 ring-black opacity-100 scale-105'
                                            : 'opacity-50 hover:opacity-80'
                                            }`}
                                    >
                                        <img
                                            src={slide}
                                            alt={`Thumbnail ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
