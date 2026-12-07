export interface ExpertiseCard {
  id: string;
  title: string;
  description: string;
  status: 'Demonstrated Experience' | 'Core & Career Interest';
  highlights: string[];
}

export interface ProfileHighlight {
  id: string;
  label: string;
  value: number;
  decimals?: number;
  suffix?: string;
  detail: string;
}

export const PROFILE = {
  fullName: 'Rohit Khandsole',
  monogram: 'RK',
  location: 'Pune, Maharashtra, India',
  email: 'rohitkhandsole@gmail.com',
  linkedin: 'https://linkedin.com/in/Rohit-Khandsole',
  github: 'https://github.com/Rohitkhandsole',
  careerLevel: 'Early-career analytics and data science professional',
  highestQualification: 'MBA in Business Analytics',
  availability: 'Open to Opportunities',
  availabilityDetail: 'Open to relevant full-time career opportunities',
  primaryTitle: 'Data Analyst | Business Analyst | Data Scientist',
  animatedRoles: [
    'Data Analyst',
    'Business Analyst',
    'Data Scientist',
    'BI Analyst',
    'Machine Learning Enthusiast',
  ],
  additionalRoles: [
    'Financial Analyst',
    'Business Intelligence Analyst',
    'AI/ML Engineer',
    'Python Developer',
    'Data Engineer',
    'MIS Analyst',
  ],
  heroHeadline: 'Turning Complex Data into Intelligent Business Decisions.',
  secondaryTagline: 'Bridging Business, Data and Artificial Intelligence.',
  introduction: [
    'I am Rohit Khandsole, an MBA graduate specializing in Business Analytics with hands-on internship experience in Data Science and Business Analysis. My background combines business knowledge, statistical analysis, programming, machine learning and data visualization.',
    'I enjoy transforming complex datasets into meaningful insights, developing predictive models, creating interactive dashboards and solving business problems through analytical thinking. My goal is to help organizations make informed, measurable and data-driven decisions.',
  ],
  aboutBackground: [
    'I am an MBA Business Analytics graduate with a Bachelor of Commerce degree and practical experience in data science, business analysis and machine learning.',
    'My interdisciplinary background helps me understand both business requirements and technical solutions. I work with analytical tools such as Python, SQL, Power BI and Excel to extract insights, develop dashboards, identify trends and support decision-making.',
    'My technical interests include predictive analytics, business intelligence, financial analytics, statistical modeling, deep learning, time-series forecasting and AI applications.',
  ],
  resumePath: 'assets/resume/Rohit_Khandsole_Resume.pdf',
  highlights: [
    {
      id: 'cgpa',
      label: 'MBA CGPA',
      value: 8.68,
      decimals: 2,
      detail: 'MBA in Business Analytics',
    },
    {
      id: 'internships',
      label: 'Documented Internships',
      value: 2,
      decimals: 0,
      detail: 'Data Science & Business Analysis',
    },
    {
      id: 'certificates',
      label: 'Verified Certificate PDFs',
      value: 5,
      decimals: 0,
      detail: 'IABAC, NPTEL IIT Roorkee, Deloitte Forage, Simplilearn',
    },
    {
      id: 'repos',
      label: 'GitHub Project Repos',
      value: 5,
      decimals: 0,
      detail: 'Public analytics & ML repositories',
    },
  ] as ProfileHighlight[],
  expertiseCards: [
    {
      id: 'data-analytics',
      title: 'Data Analytics',
      description: 'Data cleaning, EDA, statistical analysis and reporting.',
      status: 'Demonstrated Experience',
      highlights: ['Python & SQL', 'Pandas & NumPy', 'Data Validation & EDA'],
    },
    {
      id: 'business-analytics',
      title: 'Business Analytics',
      description: 'Business requirements, KPI analysis and process improvement.',
      status: 'Demonstrated Experience',
      highlights: ['Stakeholder Alignment', 'Power BI & Excel', 'Process Mapping'],
    },
    {
      id: 'financial-analytics',
      title: 'Financial Analytics',
      description: 'Financial data interpretation, revenue analytics and credit risk modeling interests.',
      status: 'Core & Career Interest',
      highlights: ['B.Com Foundation', 'Revenue & Banking Analytics', 'Credit Risk Study'],
    },
    {
      id: 'data-science-ai',
      title: 'Data Science & AI',
      description: 'Predictive modeling, machine learning and deep learning.',
      status: 'Demonstrated Experience',
      highlights: ['Scikit-learn Pipelines', 'TensorFlow & Keras', 'Time-Series Forecasting'],
    },
  ] satisfies ExpertiseCard[],
  valueProps: [
    {
      title: 'Business & Technical Understanding',
      detail: 'Combines a B.Com + MBA Business Analytics foundation with Python, SQL, and BI execution.',
    },
    {
      title: 'Analytical Problem-Solving',
      detail: 'Frames business questions into structured hypotheses, leakage-safe features, and measurable metrics.',
    },
    {
      title: 'Data Cleaning & Validation',
      detail: 'Handles missing values, inconsistent types, decimal formatting issues, and quality audits prior to analysis.',
    },
    {
      title: 'Predictive Analytics',
      detail: 'Builds and compares classification, regression, and time-series forecasting pipelines.',
    },
    {
      title: 'Dashboard Development',
      detail: 'Designs KPI dashboards in Power BI, Tableau, and Excel to surface trends and operational drivers.',
    },
    {
      title: 'Clear Communication of Insights',
      detail: 'Translates technical model outputs and threshold trade-offs into actionable guidance for stakeholders.',
    },
    {
      title: 'Continuous Professional Development',
      detail: 'Actively expanding depth across Financial Analytics, Generative AI, Agentic AI, and RAG architectures.',
    },
  ],
  contact: {
    heading: "Let's Work Together",
    supportingText:
      'I am open to opportunities in data analytics, business intelligence, business analysis, financial analytics, data science and artificial intelligence. If you are looking for an analytical professional who understands both business and technology, I would be happy to connect.',
  },
} as const;
