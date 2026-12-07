export interface CloudTechItem {
  id: string;
  name: string;
  category: string;
  summary: string;
  projects: string[];
  color: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  isLearningInterest?: boolean;
  skills: {
    name: string;
    context: string;
  }[];
}

export const TECH_CLOUD_ITEMS: CloudTechItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Programming & Databases',
    summary: 'Core language for EDA, ETL pipelines, statistical modeling, and ML/DL notebooks.',
    projects: [
      'Portuguese Bank Marketing Prediction',
      'House Price Prediction',
      'ABC Tech ITSM ML Project',
      'Rice Leaf Disease Detection',
    ],
    color: '#00D9FF',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Programming & Databases',
    summary: 'Structured querying, joins, aggregations, and extraction for analytics and BI.',
    projects: ['Customer Behavior Analysis', 'Rubixe & MK e-Tech Internships'],
    color: '#38BDF8',
  },
  {
    id: 'power-bi',
    name: 'Power BI',
    category: 'Business Intelligence',
    summary: 'Interactive KPI dashboards, data modeling, Power Query, and DAX measures.',
    projects: ['Customer Behavior Analysis', 'Vendor Sales and Performance Analysis'],
    color: '#F59E0B',
  },
  {
    id: 'excel',
    name: 'Excel',
    category: 'Business Intelligence',
    summary: 'Pivot tables, VLOOKUP/XLOOKUP, data validation, and operational reporting.',
    projects: ['MK e-Tech Business Analysis', 'Vendor Sales and Performance Analysis'],
    color: '#10B981',
  },
  {
    id: 'tensorflow',
    name: 'TensorFlow',
    category: 'Deep Learning & AI',
    summary: 'MobileNetV2 transfer learning and LSTM sequence modeling with Keras.',
    projects: ['Rice Leaf Disease Detection', 'Real-Time Traffic Time-Series Forecasting'],
    color: '#FB923C',
  },
  {
    id: 'tableau',
    name: 'Tableau',
    category: 'Business Intelligence',
    summary: 'Visual storytelling and comparative KPI exploration for business audiences.',
    projects: ['BI & Visual Analytics Practice'],
    color: '#6366F1',
  },
  {
    id: 'scikit-learn',
    name: 'Scikit-learn',
    category: 'Machine Learning',
    summary: 'ColumnTransformer pipelines, cross-validation, classification, and regression.',
    projects: [
      'Portuguese Bank Marketing Prediction',
      'House Price Prediction',
      'ABC Tech ITSM ML Project',
    ],
    color: '#F97316',
  },
  {
    id: 'pandas',
    name: 'Pandas',
    category: 'Data Analytics',
    summary: 'DataFrame cleaning, resampling, group aggregations, and feature engineering.',
    projects: [
      'Portuguese Bank Marketing Prediction',
      'ABC Tech ITSM ML Project',
      'Customer Behavior Analysis',
    ],
    color: '#8B5CF6',
  },
  {
    id: 'numpy',
    name: 'NumPy',
    category: 'Data Analytics',
    summary: 'Vectorized numerical computation, array transforms, and metric calculations.',
    projects: ['House Price Prediction', 'Rice Leaf Disease Detection', 'Rubixe Internship'],
    color: '#06B6D4',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Developer Tools',
    summary: 'Version-controlled notebooks, reproducible project structures, and documentation.',
    projects: ['5 Public Analytics & ML Repositories'],
    color: '#E2E8F0',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Programming & Databases',
    summary: 'Relational database querying and structured data extraction workflows.',
    projects: ['ABC Tech ITSM ML Project', 'Customer Behavior Analysis'],
    color: '#0EA5E9',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Programming & Databases',
    summary: 'Analytical SQL querying, relational schema design, and reporting extracts.',
    projects: ['SQL Analytics & Data Modeling'],
    color: '#60A5FA',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming-databases',
    title: 'Programming & Databases',
    subtitle: 'Core querying and scripting stack across analytics and ML workflows',
    skills: [
      { name: 'Python', context: 'Used across all 5 ML/DL projects & Rubixe internship' },
      { name: 'SQL', context: 'Customer Behavior Analysis & analytical reporting' },
      { name: 'MySQL', context: 'Relational data extraction (ABC Tech ITSM pipeline)' },
      { name: 'PostgreSQL', context: 'Relational querying & analytical schema design' },
    ],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    subtitle: 'Data preparation, statistical exploration, and quality engineering',
    skills: [
      { name: 'Pandas', context: 'Tabular ETL, resampling & feature engineering' },
      { name: 'NumPy', context: 'Array transforms & log-target scaling' },
      { name: 'Exploratory Data Analysis', context: 'Distribution, imbalance & correlation audits' },
      { name: 'Statistical Analysis', context: 'ADF stationarity testing & hypothesis checks' },
      { name: 'Data Cleaning', context: 'Decimal normalization, deduplication & type coercion' },
      { name: 'Data Preprocessing', context: 'Imputation, encoding & leakage-safe pipelines' },
      { name: 'Data Validation', context: 'ITIL matrix cross-checks & supplier quality audits' },
      { name: 'Data Quality', context: 'Missing-value diagnostics & anomaly checks' },
      { name: 'ETL', context: '3-year multi-supplier pipeline & CSV/SQL ingestion' },
      { name: 'Trend Analysis', context: 'Quarterly volume & purchasing pattern tracking' },
      { name: 'Root Cause Analysis', context: 'Failure-prone asset & churn driver investigation' },
      { name: 'Time-Series Analysis', context: 'SARIMA, Holt-Winters & LSTM sequential modeling' },
    ],
  },
  {
    id: 'business-intelligence',
    title: 'Business Intelligence',
    subtitle: 'Executive reporting, DAX modeling, and visual storytelling',
    skills: [
      { name: 'Power BI', context: 'Customer Behavior & Vendor Performance dashboards' },
      { name: 'DAX', context: 'CLV, cohort & supplier KPI measures' },
      { name: 'Power Query', context: 'Automated shaping & dashboard refresh prep' },
      { name: 'Tableau', context: 'Interactive business metrics & trend views' },
      { name: 'Advanced Excel', context: 'MK e-Tech reporting & Vendor Analytics' },
      { name: 'Pivot Tables', context: 'Multi-dimensional operational summaries' },
      { name: 'VLOOKUP / XLOOKUP', context: 'Cross-table reconciliation & validation' },
      { name: 'KPI Dashboards', context: 'Revenue drivers, seasonality & cost efficiency' },
      { name: 'Matplotlib', context: 'Notebook diagnostic plots & model comparisons' },
      { name: 'Data Visualization', context: 'Stakeholder-ready charts & confusion matrices' },
    ],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    subtitle: 'Supervised pipelines, tuning, and imbalanced-class evaluation',
    skills: [
      { name: 'Scikit-learn', context: 'ColumnTransformer, Pipeline & model selection' },
      { name: 'Linear Regression', context: 'Log-target Ames housing price modeling (R² 0.9325)' },
      { name: 'Logistic Regression', context: 'Balanced baseline classifiers for bank & ITSM data' },
      { name: 'Classification', context: 'Term-deposit propensity, P1/P2 & department tagging' },
      { name: 'Regression', context: 'Residential pricing & audience rating pipelines' },
      { name: 'Clustering', context: 'Customer segmentation & behavioral grouping' },
      { name: 'Decision Trees', context: 'Interpretable classification & tree baselines' },
      { name: 'Random Forest', context: 'Top candidate in Bank Marketing & ITSM Priority tasks' },
      { name: 'Feature Engineering', context: 'Aggregate areas, house age & temporal features' },
      { name: 'Model Evaluation', context: 'PR-AUC, ROC-AUC, threshold curves, RMSE & MAE' },
    ],
  },
  {
    id: 'deep-learning-ai',
    title: 'Deep Learning & Artificial Intelligence',
    subtitle: 'Neural architectures for computer vision and sequential forecasting',
    skills: [
      { name: 'TensorFlow', context: 'Rice Leaf Disease Detection (MobileNetV2 & CNN)' },
      { name: 'Keras', context: 'Training-only augmentation & LSTM forecasting layers' },
      { name: 'PyTorch', context: 'Deep learning experimentation & tensor workflows' },
      { name: 'Neural Networks', context: 'Custom CNN & transfer-learning classification heads' },
      { name: 'LSTM', context: 'Sequential traffic forecasting & anomaly study' },
    ],
  },
  {
    id: 'business-skills',
    title: 'Business Skills',
    subtitle: 'Translating analytical findings into operational decisions',
    skills: [
      { name: 'Business Analysis', context: 'MK e-Tech Business Analyst Internship' },
      { name: 'Requirements Gathering', context: 'Stakeholder scoping with dev & marketing teams' },
      { name: 'Process Analysis', context: 'Identifying process gaps & triage bottlenecks' },
      { name: 'KPI Analysis', context: 'SLA priority, supplier cost & conversion tracking' },
      { name: 'Business Reporting', context: 'Executive summaries & actionable recommendations' },
      { name: 'Stakeholder Communication', context: 'Presenting insights to non-technical audiences' },
    ],
  },
  {
    id: 'developer-tools',
    title: 'Developer Tools',
    subtitle: 'Reproducible coding, notebook, and version-control environments',
    skills: [
      { name: 'Git', context: 'Branching & commit history management' },
      { name: 'GitHub', context: 'Public ML project repositories & documentation' },
      { name: 'VS Code', context: 'Python scripts, TypeScript & project engineering' },
      { name: 'Jupyter Notebook', context: 'Interactive EDA, modeling & visual evaluation' },
      { name: 'Google Colab', context: 'Cloud notebook runs & deep learning experiments' },
      { name: 'PyCharm', context: 'Structured Python module development' },
      { name: 'Anaconda', context: 'Isolated scientific Python environments' },
    ],
  },
  {
    id: 'professional-development',
    title: 'Areas of Professional Development',
    subtitle: 'Active learning interests currently being explored — not presented as expert-level skills',
    isLearningInterest: true,
    skills: [
      { name: 'Financial Analytics', context: 'Learning interest — credit risk & revenue modeling' },
      { name: 'Generative AI', context: 'Learning interest — foundation models & prompt workflows' },
      { name: 'Agentic AI', context: 'Learning interest — multi-step tool-using agent patterns' },
      { name: 'LLMs', context: 'Learning interest — evaluation & enterprise text workflows' },
      { name: 'Retrieval-Augmented Generation', context: 'Learning interest — grounded Q&A architectures' },
      { name: 'LangChain', context: 'Learning interest — structured LLM orchestration chains' },
      { name: 'LangGraph', context: 'Learning interest — stateful agent workflow graphs' },
    ],
  },
];
