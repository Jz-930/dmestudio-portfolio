interface Props {
    number: string;
    title: string;
    description: string;
    className?: string;
}

export default function SectionHeader({ number, title, description, className = "" }: Props) {
    return (
        <div className={`flex flex-col md:flex-row justify-between items-baseline border-t border-[var(--color-border)] pt-8 mb-10 ${className}`}>
            <div className="flex flex-col">
                <span className="text-small mb-2">{number}</span>
                <h2 className="font-serif text-4xl md:text-5xl text-[var(--color-primary)] mt-1">{title}</h2>
            </div>
            <p className="max-w-[400px] text-base text-[var(--color-secondary)] mt-5 md:mt-0">{description}</p>
        </div>
    );
}
