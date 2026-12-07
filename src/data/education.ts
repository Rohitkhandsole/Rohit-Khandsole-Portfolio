export interface EducationItem {
  id: string;
  degree: string;
  specialization?: string;
  institution: string;
  completion: string;
  cgpa: string;
  focusAreas: string[];
}

export const EDUCATION: EducationItem[] = [
  {
    id: 'mba-ba',
    degree: 'Master of Business Administration (MBA)',
    specialization: 'Business Analytics',
    institution: 'MGM Institute of Management and Research',
    completion: 'July 2026',
    cgpa: '8.68',
    focusAreas: [
      'Business & Predictive Analytics',
      'Statistical Modeling & Machine Learning',
      'Supply Chain & Operations Revenue Analytics',
      'Business Intelligence & KPI Reporting',
    ],
  },
  {
    id: 'bcom',
    degree: 'Bachelor of Commerce (B.Com)',
    institution: 'SB College of Arts and Commerce',
    completion: 'June 2024',
    cgpa: '6.83',
    focusAreas: [
      'Accounting & Financial Foundations',
      'Business Economics & Quantitative Methods',
      'Commercial Operations & Reporting',
    ],
  },
];
