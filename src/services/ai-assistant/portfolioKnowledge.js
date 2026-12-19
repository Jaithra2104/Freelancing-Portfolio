import { academicEducation, certifications, activeResearch } from '../../data/education';

export const PORTFOLIO_KNOWLEDGE = {
  developer: {
    name: 'Jaithra Addepalli',
    role: 'Python & Full Stack Developer',
    focus: ['AI & Machine Learning', 'AI Agent Orchestration', 'Python Backend', 'Full Stack Web Development'],
    location: 'Hyderabad, India',
  },
  education: academicEducation,
  certifications,
  research: activeResearch,
  links: {
    github: 'https://github.com/Jaithra2104',
    linkedin: 'https://www.linkedin.com/in/jaithra-addepalli-510292334',
    leetcode: 'https://leetcode.com/u/jaithra2106/',
    email: 'mailto:jaithraaddepalli17@gmail.com',
    resume: '/resume.pdf',
  },
  sections: [
    'hero',
    'about',
    'experience',
    'skills',
    'projects',
    'services',
    'learning-in-public',
    'testimonials',
    'contact',
  ],
};
