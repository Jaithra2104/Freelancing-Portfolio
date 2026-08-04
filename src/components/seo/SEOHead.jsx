import { useEffect } from 'react';

const SITE_URL = 'https://www.jaithraaddepalli.site';

const viewMeta = {
  home: {
    title: 'Jaithra Addepalli — Python & Full Stack Developer | Portfolio',
    description:
      'Jaithra Addepalli is a Python & Full Stack Developer building web applications, AI tools, and automation systems with Flask, React, and modern technologies. Available for freelance projects.',
    canonical: SITE_URL + '/',
  },
  announcements: {
    title: 'Announcements — Jaithra Addepalli | Developer Updates & Resources',
    description:
      'Latest announcements, courses, certifications, and developer resources shared by Jaithra Addepalli — Python & Full Stack Developer.',
    canonical: SITE_URL + '/#announcements',
  },
};

const SEOHead = ({ currentView = 'home' }) => {
  useEffect(() => {
    const meta = viewMeta[currentView] || viewMeta.home;

    // Update document title
    document.title = meta.title;

    // Update or create meta description
    let descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) {
      descriptionMeta.setAttribute('content', meta.description);
    }

    // Update canonical link
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', meta.canonical);
    }

    // Update OG tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', meta.canonical);

    // Update Twitter tags
    const twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute('content', meta.title);

    const twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute('content', meta.description);
  }, [currentView]);

  return null;
};

export default SEOHead;
