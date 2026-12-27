import React from 'react';
import { motion } from 'framer-motion';

const Reveal = ({
    children,
    direction = 'left',
    delay = 0,
    duration = 0.55,
    distance = 48,
    className = '',
}) => {
    const variants = {
        hidden: {
            opacity: 0,
            x: direction === 'left' ? -distance : direction === 'right' ? distance : 0,
            y: direction === 'up' ? distance : direction === 'down' ? -distance : 0,
        },
        visible: {
            opacity: 1,
            x: 0,
            y: 0,
        },
    };

    return (
        <motion.div
            variants={variants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            transition={{
                duration,
                delay,
                ease: [0.22, 1, 0.36, 1],
            }}
            className={`w-full ${className}`}
        >
            {children}
        </motion.div>
    );
};

export default Reveal;
