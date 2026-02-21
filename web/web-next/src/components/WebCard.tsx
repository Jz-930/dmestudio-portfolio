'use client';
import { useState } from 'react';

interface Thumbnail {
    src: string;
    label: string;
}

interface Props {
    title: string;
    sub?: string;
    mainUrl?: string; // Optional (graphic cards might not link out)
    thumbs: Thumbnail[];
    aspectRatio?: string; // TAilwind class like aspect-[16/10]
    className?: string;
}

export default function WebCard({ title, sub, mainUrl, thumbs, aspectRatio = "aspect-[16/10]", className }: Props) {
    const [currentSrc, setCurrentSrc] = useState(thumbs[0].src);
    const [activeIdx, setActiveIdx] = useState(0);

    const handleHover = (src: string, idx: number) => {
        setCurrentSrc(src);
        setActiveIdx(idx);
    };

    const ImageArea = (
        <div
            className="relative overflow-hidden border-b border-[#eee] bg-[#f4f4f4] block cursor-pointer group/main"
            style={{ aspectRatio: aspectRatio.replace('aspect-[', '').replace(']', '').replace('/', ' / ') }}
        >

            {/* Browser Bar only for Web projects (16/10 roughly implies web usually, or check props) - simpler: check if mainUrl exists */}
            {mainUrl && (
                <div className="absolute top-0 left-0 right-0 h-[26px] bg-white z-[2] border-b border-[#eee] flex items-center pl-[12px] gap-[6px]">
                    <div className="w-[10px] h-[10px] rounded-full bg-[#ff5f57]"></div>
                    <div className="w-[10px] h-[10px] rounded-full bg-[#ffbd2e]"></div>
                    <div className="w-[10px] h-[10px] rounded-full bg-[#28c940]"></div>
                </div>
            )}

            <img
                src={currentSrc}
                loading="lazy"
                decoding="async"
                className={`w-full h-full object-cover object-top ${mainUrl ? 'pt-[26px]' : ''} transition-opacity duration-150`}
                alt={title}
            />
        </div>
    );

    return (
        <div className={`bg-white border border-[#E0E0E0] flex flex-col h-full transition-all duration-200 hover:-translate-y-[5px] hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)] ${className || ''}`}>
            {mainUrl ? (
                <a href={mainUrl} target="_blank" rel="noopener noreferrer" className="block">
                    {ImageArea}
                </a>
            ) : (
                <div>{ImageArea}</div>
            )}

            <div className="p-[25px] flex-grow flex flex-col justify-between">
                <div>
                    <h3 className="font-serif text-xl font-normal text-[var(--color-primary)]">{title}</h3>
                    {sub && <p className="text-small mt-[5px]">{sub}</p>}
                </div>
                <div className="flex gap-[10px] mt-[20px]">
                    {thumbs.map((thumb, idx) => (
                        <img
                            key={idx}
                            src={thumb.src}
                            loading="lazy"
                            className={`w-[50px] h-[50px] bg-[#ddd] cursor-pointer transition-all duration-300 object-cover border border-transparent flex-shrink-0 ${activeIdx === idx ? 'opacity-100 border-[var(--color-primary)]' : 'opacity-50 hover:opacity-100'}`}
                            style={{ width: '50px', height: '50px' }}
                            onMouseOver={() => handleHover(thumb.src, idx)}
                            alt={thumb.label}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
