/**
 * Educational journey milestones configuration.
 * Add new qualifications, certifications, or academic milestones to this array —
 * the curved SVG path and milestone layout adapt automatically to any count.
 */
export const educationMilestones = [
  {
    id: 'btech-avniet',
    institution: 'AVN Institute of Engineering & Technology (AVNIET)',
    location: 'Hyderabad',
    qualification: 'Bachelor of Technology',
    specialization: 'Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
    duration: '2024 – 2027',
    description:
      'Pursuing undergraduate studies with a focus on Artificial Intelligence, Machine Learning, and Software Engineering.',
    achievements: [
      'Building full-stack web apps, REST APIs, and intelligent automation prototypes',
      'Applying AI/ML concepts alongside core computer science fundamentals',
    ],
    logo: null,
    status: 'Ongoing',
  },
  {
    id: 'diploma-cipet',
    institution: 'CIPET',
    location: 'Vijayawada',
    qualification: 'Diploma',
    specialization: 'Plastic Processing Technology',
    duration: null,
    description:
      'Completed diploma education with a technical foundation.',
    achievements: [
      'Developed structured engineering discipline and hands-on technical problem solving',
      'Completed practical laboratory and industrial process training',
    ],
    logo: null,
    status: 'Completed',
  },
  {
    id: 'intermediate-nkr',
    institution: 'NKR Junior College',
    location: 'Repalle',
    qualification: 'Open Intermediate',
    specialization: null,
    duration: null,
    description:
      'Completed intermediate education.',
    achievements: [
      'Completed higher-secondary academic qualification with self-directed study',
    ],
    logo: null,
    status: 'Completed',
  },
  {
    id: 'ssc-mhs',
    institution: 'Municipal High School',
    location: 'Repalle',
    qualification: 'Secondary School Certificate (SSC)',
    specialization: null,
    duration: null,
    description:
      'Completed secondary education.',
    achievements: [
      'Built strong foundational knowledge across mathematics and sciences',
    ],
    logo: null,
    status: 'Completed',
  },
];

export const educationSectionMeta = {
  label: 'Academic Journey',
  title: 'Educational',
  titleHighlight: 'Journey',
  subtitle:
    'A chronological path through my academic milestones — scroll to trace the journey or click any milestone to inspect details.',
};
