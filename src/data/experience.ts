export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  duration: string;
  durationNote?: string;
  location: string;
  type: string;
  responsibilities: string[];
  skills: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'rubixe',
    company: 'Rubixe — A Brand of Think Ahead Innovations Private Limited',
    position: 'Data Science Intern',
    duration: 'August 2026 – Present',
    durationNote: 'According to the supplied December 2026 resume',
    location: 'Pune, India',
    type: 'Data Science Internship',
    responsibilities: [
      'Collect, clean and preprocess datasets using Python, Pandas and NumPy.',
      'Handle missing values, data inconsistencies and data quality issues.',
      'Perform exploratory data analysis and statistical analysis.',
      'Identify patterns, trends and meaningful insights.',
      'Apply feature selection, model training and evaluation techniques.',
      'Prepare analytical reports and visualizations for technical and non-technical audiences.',
    ],
    skills: ['Python', 'SQL', 'Pandas', 'NumPy', 'Machine Learning', 'EDA', 'Data Visualization'],
  },
  {
    id: 'mk-etech',
    company: 'MK e-Tech Private Limited',
    position: 'Business Analyst Intern',
    duration: 'June 2025 – July 2025',
    location: 'Chhatrapati Sambhajinagar, Maharashtra, India',
    type: 'Business Analysis Internship',
    responsibilities: [
      'Extracted and analyzed business datasets.',
      'Supported reporting and data-driven decision-making.',
      'Gathered and documented stakeholder requirements.',
      'Identified customer behavior trends and process gaps.',
      'Performed data validation and quality checks.',
      'Prepared analytical reports and dashboards.',
      'Collaborated with development and marketing teams.',
    ],
    skills: [
      'Business Analysis',
      'Excel',
      'Data Analysis',
      'Requirements Gathering',
      'Reporting',
      'Stakeholder Communication',
    ],
  },
];
