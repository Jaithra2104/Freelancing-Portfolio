import { projects } from './projects';

export const SKILLS_DATA = [
  {
    id: 'python',
    name: 'Python',
    category: 'Programming Languages',
    color: '#2563eb',
    proficiency: 'Strong working knowledge',
    libraries: ['Flask', 'Scikit-learn', 'XGBoost', 'Pandas', 'NumPy'],
    applications: ['Backend development', 'Machine learning', 'Data processing', 'Automation', 'AI integrations'],
    projectIds: ['friday', 'career-compass', 'customer-churn', 'smartrank'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Programming Languages',
    color: '#d97706',
    proficiency: 'Strong working knowledge',
    libraries: ['React.js', 'GSAP', 'Framer Motion', 'MediaPipe Tasks Vision'],
    applications: ['Interactive web UIs', 'Client-side state & routing', 'Browser APIs'],
    projectIds: ['taskora', 'portfolio'],
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Programming Languages',
    color: '#0d9488',
    proficiency: 'Practical experience',
    libraries: ['PostgreSQL', 'SQLite', 'MySQL', 'Supabase'],
    applications: ['Relational schema design', 'Analytical queries', 'Data persistence'],
    projectIds: ['taskora', 'friday', 'career-compass', 'smartrank'],
  },
  {
    id: 'flask',
    name: 'Flask',
    category: 'Backend',
    color: '#059669',
    proficiency: 'Strong working knowledge',
    libraries: ['Flask REST', 'Jinja2', 'SQLAlchemy'],
    applications: ['REST API development', 'ML model serving', 'Backend architecture'],
    projectIds: ['career-compass', 'taskora', 'smartrank'],
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'Frontend',
    color: '#0284c7',
    proficiency: 'Strong working knowledge',
    libraries: ['Tailwind CSS', 'Framer Motion', 'GSAP', 'React Icons'],
    applications: ['Component architecture', 'Responsive web design', 'Interactive dashboards'],
    projectIds: ['taskora', 'portfolio'],
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    category: 'AI & ML',
    color: '#4f46e5',
    proficiency: 'Strong working knowledge',
    libraries: ['Scikit-learn', 'XGBoost', 'Random Forest', 'Pandas'],
    applications: ['Predictive modeling', 'Classification pipelines', 'Feature engineering'],
    projectIds: ['career-compass', 'customer-churn'],
  },
  {
    id: 'genai',
    name: 'Generative AI & LLMs',
    category: 'AI & ML',
    color: '#7c3aed',
    proficiency: 'Practical experience',
    libraries: ['Groq API', 'Gemini API', 'Prompt Engineering', 'n8n'],
    applications: ['Conversational AI agents', 'Intent routing', 'Workflow automation'],
    projectIds: ['friday', 'portfolio'],
  },
  {
    id: 'supabase',
    name: 'Supabase & Databases',
    category: 'Databases',
    color: '#0f766e',
    proficiency: 'Practical experience',
    libraries: ['Supabase', 'PostgreSQL', 'SQLite', 'MySQL'],
    applications: ['Cloud Postgres storage', 'Authentication', 'Session persistence'],
    projectIds: ['taskora', 'friday'],
  },
  {
    id: 'tools',
    name: 'Tools & DevOps',
    category: 'Tools',
    color: '#475569',
    proficiency: 'Practical experience',
    libraries: ['Git', 'GitHub', 'Docker', 'Postman', 'n8n', 'Power BI'],
    applications: ['Version control', 'API testing', 'Workflow automation', 'Containerization'],
    projectIds: ['friday', 'taskora', 'career-compass'],
  },
];

export const PROJECT_WORKFLOWS = {
  friday: {
    id: 'friday',
    name: 'Friday AI',
    subtitle: 'Voice-driven AI assistant & automation',
    color: '#4f46e5',
    skills: ['python', 'genai', 'supabase', 'sql', 'tools'],
    nodes: [
      { id: 'input', name: 'User Voice Input', tech: 'Web Speech / Audio', role: 'Captures natural spoken commands from the user.', relatedSkills: ['JavaScript', 'Speech Recognition'] },
      { id: 'python', name: 'Python Command Processing', tech: 'Python', role: 'Parses recognized commands and routes intent to the right handler.', relatedSkills: ['Python', 'API Integration'] },
      { id: 'llm', name: 'AI Provider Integration', tech: 'Groq / Gemini', role: 'Generates contextual responses and structured action intents.', relatedSkills: ['Generative AI & LLMs', 'Prompt Engineering'] },
      { id: 'auto', name: 'Automation & Storage', tech: 'n8n / Supabase', role: 'Executes multi-step workflows and persists task/session state.', relatedSkills: ['n8n', 'Supabase', 'SQL'] },
      { id: 'output', name: 'Assistant Response', tech: 'TTS / UI', role: 'Delivers spoken and visual feedback back to the user.', relatedSkills: ['Python', 'React.js'] },
    ],
  },
  'career-compass': {
    id: 'career-compass',
    name: 'Career Compass',
    subtitle: 'ML-powered career recommendation engine',
    color: '#059669',
    skills: ['python', 'flask', 'ml', 'sql', 'tools'],
    nodes: [
      { id: 'input', name: 'User Profile Input', tech: 'HTML5 / CSS3', role: 'Collects academic background, skills, and career interests.', relatedSkills: ['Frontend'] },
      { id: 'flask', name: 'Flask Backend', tech: 'Flask / Python', role: 'Validates input payloads and orchestrates prediction requests.', relatedSkills: ['Flask', 'Python', 'REST API'] },
      { id: 'ml', name: 'ML Prediction Model', tech: 'Scikit-learn / XGBoost', role: 'Scores and classifies best-fit career paths from feature vectors.', relatedSkills: ['Machine Learning', 'XGBoost', 'Python'] },
      { id: 'db', name: 'Results & Persistence', tech: 'SQL', role: 'Stores recommendations and returns ranked career insights.', relatedSkills: ['SQL', 'Database Design'] },
    ],
  },
  taskora: {
    id: 'taskora',
    name: 'Taskora',
    subtitle: 'Full-stack task & productivity platform',
    color: '#2563eb',
    skills: ['javascript', 'react', 'flask', 'supabase', 'sql', 'tools'],
    nodes: [
      { id: 'ui', name: 'React Frontend', tech: 'React.js / Tailwind CSS', role: 'Renders responsive task boards, filters, and interactive states.', relatedSkills: ['React.js', 'JavaScript', 'Tailwind CSS'] },
      { id: 'api', name: 'Flask REST API', tech: 'Flask / Python', role: 'Handles CRUD endpoints, validation, and business logic.', relatedSkills: ['Flask', 'Python'] },
      { id: 'db', name: 'Supabase Database', tech: 'Supabase / PostgreSQL', role: 'Persists user tasks, priorities, and authentication state.', relatedSkills: ['Supabase', 'SQL'] },
    ],
  },
  smartrank: {
    id: 'smartrank',
    name: 'SmartRank',
    subtitle: 'Automated ranking & scoring backend',
    color: '#0284c7',
    skills: ['python', 'flask', 'sql'],
    nodes: [
      { id: 'ingest', name: 'Data Ingestion', tech: 'Python / SQL', role: 'Normalizes candidate/item attributes for scoring.', relatedSkills: ['Python', 'SQL'] },
      { id: 'engine', name: 'Ranking Engine', tech: 'Flask REST API', role: 'Computes weighted scores and returns sorted results.', relatedSkills: ['Flask', 'Python'] },
    ],
  },
  'customer-churn': {
    id: 'customer-churn',
    name: 'Customer Churn',
    subtitle: 'Predictive retention ML pipeline',
    color: '#0d9488',
    skills: ['python', 'ml'],
    nodes: [
      { id: 'prep', name: 'Data Preparation', tech: 'Pandas / NumPy', role: 'Cleans, encodes, and splits customer behavior datasets.', relatedSkills: ['Python'] },
      { id: 'train', name: 'Model Training', tech: 'XGBoost / Random Forest', role: 'Trains and tunes ensemble classifiers for churn risk.', relatedSkills: ['Machine Learning', 'XGBoost'] },
      { id: 'eval', name: 'Evaluation & Insights', tech: 'Scikit-learn', role: 'Measures precision/recall and identifies key churn drivers.', relatedSkills: ['Machine Learning'] },
    ],
  },
};

export function getProjectAgentsFromRepo() {
  const repoTitles = (projects || []).map((p) =>
    (p.title || '').toLowerCase().replace(/\s+/g, '')
  );
  return Object.values(PROJECT_WORKFLOWS)
    .filter((wf) => {
      const key = wf.name.toLowerCase().replace(/\s+/g, '');
      const firstWord = wf.name.split(' ')[0].toLowerCase();
      return repoTitles.some((t) => t.includes(key) || t.includes(firstWord));
    })
    .map((wf) => ({
      id: wf.id,
      name: wf.name,
      task: wf.subtitle,
      color: wf.color,
    }));
}
