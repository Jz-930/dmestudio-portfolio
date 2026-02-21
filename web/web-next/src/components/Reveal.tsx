'use client';
import { motion } from 'framer-motion';

export default function Reveal({ children, className = "" }: { children: React.ReactNode, className?: string }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
            viewport={{ once: true, margin: "0px 0px -100px 0px" }} // Start animation earlier
            className={className}
        >
            {children}
        </motion.div>
    );
}
