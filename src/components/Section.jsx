import React from 'react';

const Section = ({ id, children, className = '', fullHeight = false }) => (
    <section
        id={id}
        className={`w-full flex flex-col justify-center items-center px-5 sm:px-8 lg:px-12 py-20 sm:py-24 lg:py-28 scroll-mt-20 overflow-x-clip ${
            fullHeight ? 'min-h-screen' : ''
        } ${className}`}
    >
        {children}
    </section>
);

export default Section;
