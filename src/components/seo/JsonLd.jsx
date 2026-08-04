import { useEffect } from 'react';

const SITE_URL = 'https://www.jaithraaddepalli.site';
const PROFILE_IMAGE = `${SITE_URL}/jaithra_profile.jpg`;

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Jaithra Addepalli',
  givenName: 'Jaithra',
  familyName: 'Addepalli',
  jobTitle: 'Python & Full Stack Developer',
  description:
    'Python and Full Stack Developer specializing in Flask backends, React frontends, AI tools, and automation systems. Available for freelance projects.',
  url: SITE_URL,
  image: PROFILE_IMAGE,
  email: 'mailto:jaithraaddepalli17@gmail.com',
  sameAs: [
    'https://github.com/Jaithra2104',
    'https://www.linkedin.com/in/jaithra-addepalli-510292334',
    'https://leetcode.com/u/jaithra2106/',
  ],
  knowsAbout: [
    'Python',
    'Flask',
    'React',
    'JavaScript',
    'MySQL',
    'Tailwind CSS',
    'REST API Design',
    'n8n Workflows',
    'AI Automation',
    'Full Stack Web Development',
    'SpeechRecognition',
    'OpenAI API',
    'Power BI',
    'Git',
    'Framer Motion',
  ],
  alumniOf: {
    '@type': 'EducationalOrganization',
    name: 'Engineering College',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Hyderabad',
    addressCountry: 'IN',
  },
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: 'Jaithra Addepalli — Portfolio',
  url: SITE_URL,
  description:
    'Portfolio of Jaithra Addepalli — Python & Full Stack Developer building web apps, AI tools, and automation systems.',
  author: { '@id': `${SITE_URL}/#person` },
  inLanguage: 'en',
};

const profilePageSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  '@id': `${SITE_URL}/#profilepage`,
  name: 'Jaithra Addepalli — Python & Full Stack Developer',
  url: SITE_URL,
  mainEntity: { '@id': `${SITE_URL}/#person` },
  isPartOf: { '@id': `${SITE_URL}/#website` },
  dateCreated: '2024-01-01',
  dateModified: '2026-08-04',
  description:
    'Professional portfolio of Jaithra Addepalli showcasing projects in Python, Flask, React, AI automation, and full-stack web development.',
};

const structuredData = [personSchema, websiteSchema, profilePageSchema];

const JsonLd = () => {
  useEffect(() => {
    const scriptId = 'json-ld-structured-data';
    let script = document.getElementById(scriptId);

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(structuredData);

    return () => {
      const existing = document.getElementById(scriptId);
      if (existing) {
        existing.remove();
      }
    };
  }, []);

  return null;
};

export default JsonLd;
