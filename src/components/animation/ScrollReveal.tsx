'use client';

import { motion, useInView, useAnimation, Variant } from 'framer-motion';
import { useRef, useEffect } from 'react';

interface Props {
    children: React.ReactNode;
    width?: 'fit-content' | '100%';
    direction?: 'up' | 'down' | 'left' | 'right';
    delay?: number;
    className?: string;
}

export default function ScrollReveal({
    children,
    width = 'fit-content',
    direction = 'up',
    delay = 0.25,
    className = ""
}: Props) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const mainControls = useAnimation();

    useEffect(() => {
        if (isInView) {
            mainControls.start('visible');
        }
    }, [isInView, mainControls]);

    const variants = {
        hidden: {
            opacity: 0,
            y: direction === 'up' ? 75 : direction === 'down' ? -75 : 0,
            x: direction === 'left' ? 75 : direction === 'right' ? -75 : 0
        },
        visible: {
            opacity: 1,
            y: 0,
            x: 0,
            transition: { duration: 0.5, delay: delay }
        },
    };

    return (
        <div ref={ref} style={{ position: 'relative', width, overflow: 'hidden' }} className={className}>
            <motion.div
                variants={variants}
                initial="hidden"
                animate={mainControls}
            >
                {children}
            </motion.div>
        </div>
    );
}
