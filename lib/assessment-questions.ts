export const INTEREST_AREAS = [
  { id: 'Technology & Software', hint: 'Building apps, coding, automating things' },
  { id: 'Data & Analytics', hint: 'Finding patterns, numbers, research' },
  { id: 'Design & Creativity', hint: 'Visuals, storytelling, crafting experiences' },
  { id: 'Business & Strategy', hint: 'Leading, planning, selling, negotiating' },
  { id: 'Science & Research', hint: 'Experiments, discovery, deep investigation' },
  { id: 'Healthcare & Wellbeing', hint: 'Helping people stay healthy' },
  { id: 'Education & Social Impact', hint: 'Teaching, community, social change' },
  { id: 'Engineering & Hardware', hint: 'Machines, electronics, physical systems' },
] as const

export const WORK_STYLE_QUESTIONS = [
  {
    id: 'Ideal workday',
    question: 'Which workday sounds most energizing?',
    options: [
      'Solving a tricky technical problem in deep focus',
      'Collaborating with a team in workshops and discussions',
      'Creating something visual or written from scratch',
      'Meeting people and helping them directly',
    ],
  },
  {
    id: 'Decision style',
    question: 'When facing a big decision, you usually…',
    options: [
      'Analyze data and evidence carefully',
      'Trust intuition and past experience',
      'Ask others for perspectives first',
      'Prototype quickly and learn from results',
    ],
  },
  {
    id: 'Structure',
    question: 'How much structure do you prefer?',
    options: [
      'Clear processes and defined responsibilities',
      'A balance of structure and freedom',
      'Mostly autonomy to set my own direction',
    ],
  },
  {
    id: 'Team role',
    question: 'In group projects you naturally become the…',
    options: ['Leader who coordinates', 'Specialist who executes', 'Creative who generates ideas', 'Supporter who keeps everyone aligned'],
  },
  {
    id: 'Pace',
    question: 'Which environment suits you best?',
    options: ['Fast-paced startup', 'Stable established organization', 'Research or academic setting', 'Freelance or independent'],
  },
] as const

export type AptitudeCategory = 'logical' | 'numerical' | 'verbal' | 'spatial'

export const APTITUDE_QUESTIONS: {
  id: string
  category: AptitudeCategory
  question: string
  options: string[]
  answer: number
}[] = [
  {
    id: 'l1',
    category: 'logical',
    question: 'All engineers are problem solvers. Some problem solvers are artists. Which statement must be true?',
    options: [
      'All artists are engineers',
      'Some engineers may be artists',
      'No engineers are artists',
      'All problem solvers are engineers',
    ],
    answer: 1,
  },
  {
    id: 'l2',
    category: 'logical',
    question: 'What comes next in the sequence: 2, 6, 12, 20, 30, ?',
    options: ['40', '42', '44', '36'],
    answer: 1,
  },
  {
    id: 'n1',
    category: 'numerical',
    question: 'A course costs $240 and is discounted by 25%. What is the new price?',
    options: ['$180', '$190', '$200', '$215'],
    answer: 0,
  },
  {
    id: 'n2',
    category: 'numerical',
    question: 'If 3 developers build a feature in 8 days, how long would 4 developers take at the same rate?',
    options: ['5 days', '6 days', '7 days', '10 days'],
    answer: 1,
  },
  {
    id: 'v1',
    category: 'verbal',
    question: 'Choose the word closest in meaning to "meticulous".',
    options: ['Careless', 'Thorough', 'Hasty', 'Generous'],
    answer: 1,
  },
  {
    id: 'v2',
    category: 'verbal',
    question: 'Innovation is to progress as erosion is to…',
    options: ['Water', 'Decline', 'Mountain', 'Growth'],
    answer: 1,
  },
  {
    id: 's1',
    category: 'spatial',
    question: 'A cube is painted on all sides and cut into 27 equal smaller cubes. How many small cubes have exactly two painted faces?',
    options: ['8', '12', '6', '18'],
    answer: 1,
  },
  {
    id: 's2',
    category: 'spatial',
    question: 'Facing north, you turn 90° right, then 180°, then 90° right. Which direction are you facing?',
    options: ['North', 'East', 'South', 'West'],
    answer: 0,
  },
]

export const WORK_VALUES = [
  'Making an impact',
  'Financial growth',
  'Job stability',
  'Creativity',
  'Autonomy',
  'Continuous learning',
  'Work-life balance',
  'Innovation',
  'Helping others',
  'Leadership',
] as const
