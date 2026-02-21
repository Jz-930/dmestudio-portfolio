'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface FocusCardProps {
    card: {
        title: string;
        src: string;
        meta?: string;
    };
    index: number;
    hovered: number | null;
    setHovered: React.Dispatch<React.SetStateAction<number | null>>;
    onClick?: () => void;
    className?: string;
}

export const FocusCard = React.memo(
    ({
        card,
        index,
        hovered,
        setHovered,
        onClick,
        className
    }: FocusCardProps) => (
        <div
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
            onClick={onClick}
            className={cn(
                "relative bg-gray-100 dark:bg-neutral-900 overflow-hidden w-full h-full transition-all duration-300 ease-out cursor-pointer group",
                hovered !== null && hovered !== index && "blur-sm scale-[0.98]",
                className
            )}
        >
            {/* Using standard img tag for now to match project patterns, but Image component is available if needed */}
            <img
                src={card.src}
                alt={card.title}
                className="object-cover absolute inset-0 w-full h-full"
            />
            <div
                className={cn(
                    "absolute inset-0 bg-black/50 flex flex-col justify-end py-8 px-4 transition-opacity duration-300",
                    hovered === index ? "opacity-100" : "opacity-0"
                )}
            >
                <div className="text-xl md:text-2xl font-medium bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-200">
                    {card.title}
                </div>
                {card.meta && (
                    <div className="text-sm text-neutral-300 mt-2 uppercase tracking-wide">
                        {card.meta}
                    </div>
                )}
            </div>
        </div>
    )
);

FocusCard.displayName = 'FocusCard';
