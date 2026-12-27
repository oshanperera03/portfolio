import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const SPRING_CONFIG = {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
};

/**
 * Slides text horizontally from the left or right strictly tied to vertical
 * scroll position, working smoothly when scrolling BOTH down and up.
 */
export function SlideText({
    children,
    direction = 'left',
    distance = 90,
    exitDrift = false,
    className = '',
    as = 'div',
}) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });

    const startX = direction === 'left' ? -distance : distance;
    const endX = exitDrift ? (direction === 'left' ? distance * 0.45 : -distance * 0.45) : startX * 0.4;

    const rawX = useTransform(scrollYProgress, [0, 0.3, 0.72, 1], [startX, 0, 0, endX]);
    const rawOpacity = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], [0.08, 1, 1, 0.25]);

    const x = useSpring(rawX, SPRING_CONFIG);
    const opacity = useSpring(rawOpacity, SPRING_CONFIG);

    const MotionComponent = motion[as] || motion.div;

    return (
        <div ref={ref} className="overflow-x-clip">
            <MotionComponent
                style={{ x, opacity, willChange: 'transform, opacity' }}
                className={className}
            >
                {children}
            </MotionComponent>
        </div>
    );
}

/**
 * Two-line editorial display heading where the first line slides in from the
 * left and the second line slides in from the right on scroll (up and down).
 */
export function SplitScrollHeading({
    eyebrow,
    lineOne,
    lineTwo,
    description,
    align = 'left',
    className = '',
}) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });

    const leftRaw = useTransform(scrollYProgress, [0, 0.32, 0.72, 1], [-85, 0, 0, 40]);
    const rightRaw = useTransform(scrollYProgress, [0, 0.32, 0.72, 1], [85, 0, 0, -40]);
    const fadeRaw = useTransform(scrollYProgress, [0, 0.24, 0.78, 1], [0.1, 1, 1, 0.3]);

    const leftX = useSpring(leftRaw, SPRING_CONFIG);
    const rightX = useSpring(rightRaw, SPRING_CONFIG);
    const opacity = useSpring(fadeRaw, SPRING_CONFIG);

    const isCenter = align === 'center';

    return (
        <div
            ref={ref}
            className={`overflow-x-clip ${isCenter ? 'text-center mx-auto' : 'text-left'} ${className}`}
        >
            {eyebrow && (
                <motion.div
                    style={{ opacity }}
                    className={`inline-flex items-center gap-2.5 mb-4 ${isCenter ? 'justify-center' : ''}`}
                >
                    <span className="h-px w-8 bg-blue-600 dark:bg-blue-400" aria-hidden="true" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-blue-700 dark:text-blue-400">
                        {eyebrow}
                    </span>
                </motion.div>
            )}

            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold tracking-[-0.03em] leading-[1.08] text-slate-900 dark:text-white">
                <motion.span
                    style={{ x: leftX, opacity, willChange: 'transform, opacity' }}
                    className="block"
                >
                    {lineOne}
                </motion.span>
                {lineTwo && (
                    <motion.span
                        style={{ x: rightX, opacity, willChange: 'transform, opacity' }}
                        className="block text-slate-400 dark:text-slate-500 mt-1"
                    >
                        {lineTwo}
                    </motion.span>
                )}
            </h2>

            {description && (
                <motion.p
                    style={{ opacity }}
                    className={`mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl ${isCenter ? 'mx-auto' : ''}`}
                >
                    {description}
                </motion.p>
            )}
        </div>
    );
}

/**
 * Dual-row kinetic typography band driven directly by vertical scroll.
 * Row 1 moves left as you scroll down (right as you scroll up).
 * Row 2 moves right as you scroll down (left as you scroll up).
 */
export function ScrollKineticBand({
    topItems = ['FULL-STACK ENGINEERING', 'REACT & TYPESCRIPT', 'LARAVEL & DJANGO', 'RESTFUL APIS'],
    bottomItems = ['CYBERSECURITY FOCUS', 'IOT & EMBEDDED SYSTEMS', 'CLEAN ARCHITECTURE', 'UI/UX PRECISION'],
    className = '',
}) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });

    const topRaw = useTransform(scrollYProgress, [0, 1], ['4%', '-24%']);
    const bottomRaw = useTransform(scrollYProgress, [0, 1], ['-24%', '4%']);

    const topX = useSpring(topRaw, { stiffness: 90, damping: 24, mass: 0.4 });
    const bottomX = useSpring(bottomRaw, { stiffness: 90, damping: 24, mass: 0.4 });

    const renderRow = (items, outline = false) =>
        [...items, ...items, ...items].map((label, idx) => (
            <span
                key={`${label}-${idx}`}
                className={`inline-flex items-center shrink-0 whitespace-nowrap font-extrabold tracking-[-0.03em] text-2xl sm:text-4xl md:text-5xl ${
                    outline
                        ? 'text-stroke-subtle'
                        : 'text-slate-900/90 dark:text-white/90'
                }`}
            >
                {label}
                <span
                    className="mx-6 sm:mx-8 h-2 w-2 rounded-full bg-blue-600/80 dark:bg-blue-400/80 shrink-0"
                    aria-hidden="true"
                />
            </span>
        ));

    return (
        <div
            ref={ref}
            aria-hidden="true"
            className={`relative w-full py-10 sm:py-14 border-y border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/40 overflow-x-clip select-none ${className}`}
        >
            <div className="space-y-4 sm:space-y-5">
                <motion.div
                    style={{ x: topX, willChange: 'transform' }}
                    className="flex items-center w-max"
                >
                    {renderRow(topItems, false)}
                </motion.div>
                <motion.div
                    style={{ x: bottomX, willChange: 'transform' }}
                    className="flex items-center w-max"
                >
                    {renderRow(bottomItems, true)}
                </motion.div>
            </div>
        </div>
    );
}
