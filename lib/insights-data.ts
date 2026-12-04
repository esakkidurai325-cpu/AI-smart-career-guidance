export const TRENDING_FIELDS = [
  { field: 'AI & Machine Learning', growth: 36, openings: '1.2M' },
  { field: 'Cybersecurity', growth: 32, openings: '3.5M' },
  { field: 'Renewable Energy', growth: 28, openings: '840K' },
  { field: 'Cloud Computing', growth: 25, openings: '1.1M' },
  { field: 'Healthcare Tech', growth: 22, openings: '690K' },
  { field: 'Data Analytics', growth: 21, openings: '1.4M' },
  { field: 'Product Design', growth: 16, openings: '410K' },
  { field: 'Digital Marketing', growth: 13, openings: '760K' },
]

export type SkillCategory = 'Technical' | 'AI' | 'Business' | 'Human'

export const IN_DEMAND_SKILLS: { skill: string; category: SkillCategory; demand: number; change: number }[] = [
  { skill: 'Generative AI & LLMs', category: 'AI', demand: 96, change: 48 },
  { skill: 'Python', category: 'Technical', demand: 92, change: 12 },
  { skill: 'Cloud Architecture', category: 'Technical', demand: 89, change: 18 },
  { skill: 'Data Analysis', category: 'Technical', demand: 88, change: 15 },
  { skill: 'Prompt Engineering', category: 'AI', demand: 84, change: 41 },
  { skill: 'Cybersecurity', category: 'Technical', demand: 86, change: 22 },
  { skill: 'MLOps', category: 'AI', demand: 78, change: 34 },
  { skill: 'Critical Thinking', category: 'Human', demand: 90, change: 9 },
  { skill: 'Communication', category: 'Human', demand: 87, change: 6 },
  { skill: 'Product Management', category: 'Business', demand: 80, change: 14 },
  { skill: 'Financial Modeling', category: 'Business', demand: 70, change: 7 },
  { skill: 'UX Research', category: 'Business', demand: 72, change: 11 },
  { skill: 'Adaptability', category: 'Human', demand: 85, change: 13 },
  { skill: 'TypeScript', category: 'Technical', demand: 81, change: 17 },
  { skill: 'Responsible AI', category: 'AI', demand: 74, change: 38 },
  { skill: 'Sustainability Strategy', category: 'Business', demand: 68, change: 24 },
]

export const EMERGING_TECH = [
  {
    name: 'Agentic AI',
    description: 'Autonomous AI agents that plan and execute multi-step work across tools and systems.',
    roles: ['AI Engineer', 'Agent Ops Specialist', 'AI Product Manager'],
    maturity: 'Rapid adoption',
  },
  {
    name: 'Quantum Computing',
    description: 'Hardware and algorithms that solve optimization and simulation problems at new scales.',
    roles: ['Quantum Software Engineer', 'Quantum Researcher'],
    maturity: 'Early stage',
  },
  {
    name: 'Spatial Computing',
    description: 'Mixed-reality interfaces blending digital content with the physical world.',
    roles: ['XR Developer', 'Spatial Designer', '3D Artist'],
    maturity: 'Growing',
  },
  {
    name: 'Green Hydrogen & Storage',
    description: 'Clean fuels and next-generation batteries enabling a carbon-neutral grid.',
    roles: ['Energy Systems Engineer', 'Battery Scientist'],
    maturity: 'Growing',
  },
  {
    name: 'Precision Medicine',
    description: 'Genomics and AI tailoring diagnostics and treatment to the individual patient.',
    roles: ['Bioinformatician', 'Clinical Data Scientist'],
    maturity: 'Rapid adoption',
  },
  {
    name: 'Edge AI & IoT',
    description: 'On-device intelligence for vehicles, factories and smart infrastructure.',
    roles: ['Embedded ML Engineer', 'IoT Architect'],
    maturity: 'Growing',
  },
]

export const SALARY_LOCATIONS = [
  { id: 'us', label: 'United States', currency: 'USD', multiplier: 1 },
  { id: 'uk', label: 'United Kingdom', currency: 'GBP', multiplier: 0.58 },
  { id: 'de', label: 'Germany', currency: 'EUR', multiplier: 0.66 },
  { id: 'ca', label: 'Canada', currency: 'CAD', multiplier: 1.12 },
  { id: 'in', label: 'India', currency: 'INR', multiplier: 18.5 },
  { id: 'sg', label: 'Singapore', currency: 'SGD', multiplier: 1.05 },
  { id: 'au', label: 'Australia', currency: 'AUD', multiplier: 1.25 },
  { id: 'ae', label: 'UAE', currency: 'AED', multiplier: 2.9 },
] as const

export const SALARY_ROLES = [
  { role: 'Machine Learning Engineer', entry: 115000, mid: 150000, senior: 195000 },
  { role: 'Cloud Engineer', entry: 95000, mid: 130000, senior: 170000 },
  { role: 'Cybersecurity Analyst', entry: 80000, mid: 110000, senior: 150000 },
  { role: 'Full-Stack Developer', entry: 80000, mid: 115000, senior: 155000 },
  { role: 'Data Analyst', entry: 62000, mid: 82000, senior: 108000 },
  { role: 'UX Designer', entry: 72000, mid: 100000, senior: 140000 },
  { role: 'Product Manager', entry: 100000, mid: 140000, senior: 190000 },
  { role: 'Renewable Energy Engineer', entry: 72000, mid: 98000, senior: 135000 },
]
