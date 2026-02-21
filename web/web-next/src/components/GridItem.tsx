'use client';

interface Props {
    className?: string;
    imgSrc: string;
    title: string;
    meta: string;
    onClick: () => void;
    icon?: string; // class name for icon
    titleClassName?: string; // Optional override for title styling
}

export default function GridItem({ className, imgSrc, title, meta, onClick, icon, titleClassName }: Props) {
    return (
        <div
            className={`relative bg-[#EAEAEA] overflow-hidden cursor-pointer group ${className}`}
            onClick={onClick}
            style={{ contain: 'layout style paint' }}
        >
            <img
                src={imgSrc}
                alt={title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-[400ms] ease-out group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center opacity-0 transition-opacity duration-[300ms] text-white p-5 text-center group-hover:opacity-100 z-10">
                <div className={`font-serif text-[1.8rem] mb-[5px] translate-y-[10px] transition-transform duration-[300ms] group-hover:translate-y-0 ${titleClassName || ''}`}>
                    {icon && <i className={`${icon} mr-2`}></i>} {title}
                </div>
                <div className="text-[0.8rem] uppercase tracking-[1px] opacity-80">
                    {meta}
                </div>
            </div>
        </div>
    );
}
