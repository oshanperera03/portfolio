import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({ title, description, image, url, type = 'website' }) => {
    const siteTitle = "Oshan Perera";
    const defaultDescription = "Explore the portfolio of Oshan Perera, featuring modern web applications, IoT systems, and full-stack projects.";
    const defaultImage = "https://oshanperera03.github.io/portfolio/assets/portfolio.png";
    const siteUrl = "https://oshanperera03.github.io/portfolio/";

    const seoTitle = title ? `${title} | ${siteTitle}` : `${siteTitle} — Full-Stack Developer`;
    const seoDescription = description || defaultDescription;
    const seoImage = image || defaultImage;
    const seoUrl = url ? `${siteUrl}#${url}` : siteUrl;

    return (
        <Helmet>
            <title>{seoTitle}</title>
            <meta name="description" content={seoDescription} />

            <meta property="og:title" content={seoTitle} />
            <meta property="og:description" content={seoDescription} />
            <meta property="og:image" content={seoImage} />
            <meta property="og:url" content={seoUrl} />
            <meta property="og:type" content={type} />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={seoUrl} />
            <meta name="twitter:title" content={seoTitle} />
            <meta name="twitter:description" content={seoDescription} />
            <meta property="twitter:image" content={seoImage} />
        </Helmet>
    );
};

export default SEO;
