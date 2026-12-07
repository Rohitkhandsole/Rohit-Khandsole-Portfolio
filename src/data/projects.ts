export type ProjectCategory =
  | 'Data Analytics'
  | 'Business Analytics'
  | 'Financial Analytics'
  | 'Machine Learning'
  | 'Deep Learning'
  | 'Computer Vision'
  | 'Time-Series Forecasting'
  | 'Internship Projects';

export type ProjectCoverTheme =
  | 'banking'
  | 'housing'
  | 'riceleaf'
  | 'gaming'
  | 'itsm'
  | 'customer'
  | 'vendor'
  | 'traffic'
  | 'churn'
  | 'credit'
  | 'leads'
  | 'temperature'
  | 'xray'
  | 'catsdogs';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  categories: ProjectCategory[];
  coverTheme: ProjectCoverTheme;
  status: 'Completed — GitHub Verified' | 'Documented Portfolio Project' | 'Training Case Study — Implementation Pending';
  isBriefOnly: boolean;
  githubUrl?: string;
  repoLanguage?: string;
  repoUpdated?: string;
  businessProblem: string;
  objective: string;
  datasetOverview?: string;
  methodology: string[];
  techStack: string[];
  findings: string[];
  metrics?: ProjectMetric[];
  limitations: string[];
  specialNotice?: string;
  hasIllustrativeDashboard?: boolean;
}

export const PROJECT_FILTER_CATEGORIES: ('All Projects' | ProjectCategory)[] = [
  'All Projects',
  'Data Analytics',
  'Business Analytics',
  'Financial Analytics',
  'Machine Learning',
  'Deep Learning',
  'Computer Vision',
  'Time-Series Forecasting',
  'Internship Projects',
];

export const COMPLETED_PROJECTS: ProjectItem[] = [
  {
    id: 'portuguese-bank-marketing',
    title: 'Portuguese Bank Marketing Prediction',
    subtitle: 'Banking Analytics · Leakage-Safe Term Deposit Propensity Model',
    categories: ['Financial Analytics', 'Machine Learning', 'Data Analytics'],
    coverTheme: 'banking',
    status: 'Completed — GitHub Verified',
    isBriefOnly: false,
    githubUrl: 'https://github.com/Rohitkhandsole/Portuguese_Bank_Project_CDS',
    repoLanguage: 'Jupyter Notebook',
    repoUpdated: '2026-10-31',
    businessProblem:
      'Direct phone marketing campaigns face low overall conversion (11.27% subscription rate, 7.88:1 class imbalance). Contacting customers indiscriminately wastes call-center capacity.',
    objective:
      'Analyze bank marketing campaign records and build a realistic pre-call propensity model to predict whether a customer will subscribe to a term deposit.',
    datasetOverview:
      'UCI / Banco de Portugal bank-additional-full dataset (41,188 customer contact records, 21 original columns; 19 predictive features after removing target `y` and post-call `duration`). Stratified 80/20 split (32,950 train / 8,238 test).',
    methodology: [
      'Excluded `duration` from the production feature set because call duration is only known after a call ends — preventing post-hoc data leakage in pre-call targeting.',
      'Retained `pdays = 999` as the explicit indicator for customers not previously contacted.',
      'Built a Scikit-learn ColumnTransformer with median imputation + StandardScaler for numeric attributes and most-frequent imputation + OneHotEncoder(handle_unknown="ignore") for categoricals.',
      'Trained and compared Random Forest, Extra Trees, balanced Logistic Regression, and Decision Tree using PR-AUC as the primary ranking metric for imbalanced classification.',
      'Ran threshold sensitivity analysis (0.10 to 0.90) and permutation feature importance measured by PR-AUC drop on the held-out test set.',
    ],
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'Joblib'],
    findings: [
      'Random Forest achieved the strongest overall ranking (PR-AUC 0.4910, ROC-AUC 0.8070, Accuracy 87.34%, Recall 61.85%, Precision 45.45%, F1 0.5240 at 0.50 threshold).',
      'Threshold tuning showed peak F1 of 0.5335 at threshold 0.60 (49.8% precision, 57.4% recall, 1,070 customers flagged), enabling capacity-based campaign planning.',
      'Top permutation drivers were `pdays`, `emp.var.rate`, `poutcome`, `nr.employed`, `euribor3m`, and `contact`.',
    ],
    metrics: [
      { label: 'Best Model', value: 'Random Forest' },
      { label: 'ROC-AUC', value: '0.8070' },
      { label: 'PR-AUC', value: '0.4910' },
      { label: 'Accuracy', value: '87.34%' },
    ],
    limitations: [
      'Requires time-based out-of-time validation, probability calibration, and controlled campaign A/B testing before live deployment.',
      'Excludes `duration` intentionally, so metrics reflect realistic pre-call predictability rather than inflated post-call scores.',
    ],
  },
  {
    id: 'abc-tech-itsm',
    title: 'ABC Tech ITSM ML Project',
    subtitle: 'IT Service Management · Multi-Task Priority, Forecasting & Asset Risk',
    categories: ['Machine Learning', 'Data Analytics', 'Time-Series Forecasting', 'Business Analytics'],
    coverTheme: 'itsm',
    status: 'Completed — GitHub Verified',
    isBriefOnly: false,
    githubUrl: 'https://github.com/Rohitkhandsole/ABC_Tech_Internship_Project',
    repoLanguage: 'Jupyter Notebook / Python',
    repoUpdated: '2026-11-19',
    businessProblem:
      'ABC Tech processes ~22,000–25,000 IT incidents annually under ITIL workflows, yet manual triage caused reassignments, SLA pressure on P1/P2 incidents, and reactive capacity planning.',
    objective:
      'Deliver four integrated ML solutions: (1) high-priority P1/P2 escalation prediction, (2) quarterly & annual volume forecasting, (3) priority & department auto-tagging, and (4) Request for Change (RFC) & high-risk asset identification.',
    datasetOverview:
      '46,606 historical ITIL incident ticket records (2012–2014, 25 columns). Note: Independent ML capstone project (PR-0012); does not represent employment at ABC Tech.',
    methodology: [
      'Standardized column names, normalized comma-separated decimal strings in `Handle_Time_hrs`, and parsed `DD/MM/YYYY` timestamps.',
      'Enforced strict intake-stage leakage prevention by excluding post-resolution fields (`Close_Time`, `Resolved_Time`, `Handle_Time_hrs`, `Closure_Code`, `Reopen_Time`, `Status`, `No_of_Reassignments`) and `Impact`/`Urgency` for pre-triage prediction.',
      'Evaluated Balanced Random Forest, HistGradientBoosting, and Balanced Logistic Regression for imbalanced P1/P2 detection (1.5% positive share).',
      'Checked monthly ticket volume stationarity with the Augmented Dickey-Fuller (ADF) test (p = 1.0000, non-stationary) before fitting Holt-Winters and SARIMA 4-quarter forecasts.',
    ],
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Statsmodels (SARIMA)', 'Matplotlib', 'Joblib'],
    findings: [
      'Task 1 (P1/P2 Priority): Balanced Random Forest reached 98.32% accuracy, 75.00% recall, 47.30% precision, 0.5801 F1, and 0.9514 ROC-AUC on 9,046 test tickets.',
      'Task 3 (Auto-Tagging): Department (`CI_Cat`) classifier achieved 75.76% accuracy (0.7863 Weighted F1); Priority multi-class tagger achieved 0.6401 Weighted F1.',
      'Task 4 (RFC Prediction, 1.2% positive class): Achieved 0.8079 ROC-AUC and ranked top failure-prone `CI_Name` assets for proactive remediation.',
    ],
    metrics: [
      { label: 'Records Analyzed', value: '46,606' },
      { label: 'P1/P2 ROC-AUC', value: '0.9514' },
      { label: 'CI_Cat Weighted F1', value: '0.7863' },
      { label: 'RFC ROC-AUC', value: '0.8079' },
    ],
    limitations: [
      'Historical 2012–2014 ticket distribution requires retraining and drift monitoring on current ITSM logs before production integration.',
      'Extreme class imbalance in Priority 1 and RFC classes yields lower precision at default thresholds, requiring human-in-the-loop triage review.',
    ],
  },
  {
    id: 'house-price-prediction',
    title: 'House Price Prediction',
    subtitle: 'Regression Analytics · Ames Residential Valuation & Feature Drivers',
    categories: ['Machine Learning', 'Data Analytics'],
    coverTheme: 'housing',
    status: 'Completed — GitHub Verified',
    isBriefOnly: false,
    githubUrl: 'https://github.com/Rohitkhandsole/HousePricePrediction_Project_CDS',
    repoLanguage: 'Jupyter Notebook',
    repoUpdated: '2026-11-02',
    businessProblem:
      'Buyers and real estate analysts need transparent, data-backed residential valuation estimates and an understanding of which property attributes drive sale prices.',
    objective:
      'Build and compare regression pipelines to predict residential `SalePrice` accurately while preventing preprocessing leakage and identifying key valuation drivers.',
    datasetOverview:
      'Ames, Iowa residential home sales dataset (`Data/data.csv`, 1,460 property records with structural, neighborhood, and quality attributes).',
    methodology: [
      'Removed identifier column `Id` and engineered domain features: `TotalSF`, `TotalBathrooms`, `HouseAgeAtSale`, `YearsSinceRemodel`, and `GarageToLivingAreaRatio`.',
      'Handled right-skewed `SalePrice` using `TransformedTargetRegressor` (`log1p` during fitting, `expm1` for dollar-scale evaluation).',
      'Built leakage-safe ColumnTransformer pipelines (median imputation + StandardScaler for numeric, most-frequent + OneHotEncoder for categorical) compared via 5-fold CV.',
      'Evaluated Linear Regression, Ridge Regression, Extra Trees, RandomizedSearchCV-tuned Extra Trees, Random Forest, and Gradient Boosting on a held-out test split.',
    ],
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'Joblib'],
    findings: [
      'Linear Regression with log-transformed target achieved the lowest hold-out RMSE ($22,762.05), MAE ($14,863.59), and highest R² (0.9325).',
      'Ridge Regression (R² 0.9176, RMSE $25,138.31) and Extra Trees (R² 0.9108, RMSE $26,162.89) followed closely.',
      'Permutation importance identified `OverallQual`, `Neighborhood`, `GrLivArea`, `TotalSF`, `GarageArea`, and `OverallCond` as top price drivers.',
    ],
    metrics: [
      { label: 'Best Model', value: 'Linear (Log-Target)' },
      { label: 'Hold-out R²', value: '0.9325' },
      { label: 'Hold-out RMSE', value: '$22,762' },
      { label: 'Hold-out MAE', value: '$14,864' },
    ],
    limitations: [
      'Trained on historical Ames, Iowa transactions (1,460 records); not calibrated to live real estate listings or other geographic markets.',
    ],
  },
  {
    id: 'rice-leaf-disease-detection',
    title: 'Rice Leaf Disease Detection',
    subtitle: 'Computer Vision · Transfer Learning vs Classical Baseline Study',
    categories: ['Computer Vision', 'Deep Learning', 'Machine Learning'],
    coverTheme: 'riceleaf',
    status: 'Completed — GitHub Verified',
    isBriefOnly: false,
    githubUrl: 'https://github.com/Rohitkhandsole/RiceLeaf_Disease_Detection_CDS',
    repoLanguage: 'Jupyter Notebook / TensorFlow',
    repoUpdated: '2026-11-09',
    businessProblem:
      'Small image datasets in agricultural settings make training deep neural networks from scratch prone to severe overfitting.',
    objective:
      'Compare transfer learning (MobileNetV2), a custom CNN trained from scratch, and a classical HOG + SVM baseline across three rice leaf disease classes.',
    datasetOverview:
      '119 labeled leaf images across 3 classes: Bacterial leaf blight (40), Brown spot (40), and Leaf smut (39). Stratified 70/15/15 train/validation/test split.',
    methodology: [
      'Applied stratified splitting before any data augmentation so augmented training variants never leaked into validation or test sets.',
      'Configured training-only Keras augmentation layers (`RandomFlip`, `RandomRotation`, `RandomZoom`, `RandomContrast`) on 224×224 RGB inputs.',
      'Benchmarked three paradigms: ImageNet-pretrained MobileNetV2 transfer learning + fine-tuning, a 3-block Custom CNN from scratch, and HOG feature extraction + RBF SVM.',
      'Performed controlled ablation comparing CNN training with and without augmentation, plus visual error inspection on misclassified test images.',
    ],
    techStack: ['Python', 'TensorFlow', 'Keras', 'Scikit-learn', 'scikit-image (HOG)', 'Pillow', 'Pandas'],
    findings: [
      'MobileNetV2 achieved 83.33% test accuracy (0.8302 macro precision, 0.8333 macro recall, 0.8279 macro F1).',
      'HOG + RBF SVM baseline reached 55.56% accuracy (0.5536 macro F1), demonstrating strong classical baseline value on small data.',
      'Custom CNN trained from scratch scored 27.78% accuracy (0.1449 macro F1), confirming transfer learning advantage on 119-image datasets.',
    ],
    metrics: [
      { label: 'Best Model', value: 'MobileNetV2' },
      { label: 'Test Accuracy', value: '83.33%' },
      { label: 'Macro F1', value: '0.8279' },
      { label: 'Dataset Size', value: '119 Images' },
    ],
    limitations: [
      'Very small test split (18 images out of 119 total), so accuracy estimates carry high variance across splits.',
    ],
    specialNotice:
      'Educational AI & computer vision study only — not a validated agricultural diagnostic product.',
  },
  {
    id: 'pubg-game-winner-prediction',
    title: 'PUBG Game Winner Prediction',
    subtitle: 'Gaming Analytics · Match Placement & Performance Modeling',
    categories: ['Machine Learning', 'Data Analytics'],
    coverTheme: 'gaming',
    status: 'Completed — GitHub Verified',
    isBriefOnly: false,
    githubUrl: 'https://github.com/Rohitkhandsole/PUBG_Game_Winner_Prediction_CDS',
    repoLanguage: 'Repository Initialized',
    repoUpdated: '2026-11-12',
    businessProblem:
      'Battle-royale telemetry spans movement, combat, survival, and team-support metrics, creating a high-dimensional problem for predicting match placement outcomes.',
    objective:
      'Analyze player performance and gameplay statistics to predict match outcomes or placement percentiles.',
    methodology: [
      'Planned workflow covers player telemetry EDA, match-type segmentation, feature engineering around combat/survival ratios, and regression/ranking evaluation.',
    ],
    techStack: ['Python', 'Pandas', 'Scikit-learn', 'GitHub'],
    findings: [
      'Repository inspection confirmed the public repo exists on GitHub (updated Nov 12, 2026), but currently contains no committed notebook or output files.',
    ],
    limitations: [
      'Implementation details, exact prediction target (e.g. `winPlacePerc` regression vs classification), and evaluation metrics cannot be confirmed until code and notebooks are pushed to the repository.',
    ],
    specialNotice:
      'Repository inspection note: Public GitHub repo currently has an empty file tree; objective retained and unconfirmed metrics omitted.',
  },
  {
    id: 'customer-behavior-analysis',
    title: 'Customer Behavior Analysis',
    subtitle: 'Business Intelligence · Customer Segmentation & CLV Dashboard',
    categories: ['Data Analytics', 'Business Analytics'],
    coverTheme: 'customer',
    status: 'Documented Portfolio Project',
    isBriefOnly: false,
    businessProblem:
      'Commercial teams lacked visibility into which customer segments and product categories drove recurring revenue and Customer Lifetime Value (CLV).',
    objective:
      'Clean and analyze multi-thousand customer records, surface purchasing behavior and revenue drivers, and build an interactive Power BI dashboard.',
    datasetOverview: 'Cleaned and analyzed more than 4,000 customer records across purchasing transactions.',
    methodology: [
      'Performed SQL extraction and Python data cleaning across 4,000+ customer records.',
      'Segmented customer cohorts by purchase frequency, recency, and spend contribution.',
      'Modeled DAX measures in Power BI to track revenue trends, segment shares, and customer lifetime value.',
    ],
    techStack: ['Python', 'SQL', 'Power BI', 'DAX'],
    findings: [
      'Consolidated 4,000+ customer records into segment-level revenue and CLV views.',
      'Identified high-value repeat segments and key seasonal revenue drivers for retention targeting.',
    ],
    metrics: [
      { label: 'Records Analyzed', value: '4,000+' },
      { label: 'Core BI Tool', value: 'Power BI + DAX' },
      { label: 'Key Focus', value: 'Segments & CLV' },
    ],
    limitations: [
      'Original `.pbix` screenshot is not attached to this static web build; an illustrative preview layout is displayed instead.',
    ],
    hasIllustrativeDashboard: true,
  },
  {
    id: 'vendor-sales-performance',
    title: 'Vendor Sales and Performance Analysis',
    subtitle: 'Supply Chain Analytics · Multi-Year Supplier & Cost Efficiency ETL',
    categories: ['Business Analytics', 'Data Analytics'],
    coverTheme: 'vendor',
    status: 'Documented Portfolio Project',
    isBriefOnly: false,
    businessProblem:
      'Procurement teams needed unified visibility across multiple suppliers to evaluate delivery consistency, seasonal demand shifts, and unit-cost efficiency.',
    objective:
      'Process multi-year supplier transaction data through Python ETL and quality checks, then surface supplier KPIs in Power BI dashboards.',
    datasetOverview: 'Three years of historical procurement and sales data covering more than 20 suppliers.',
    methodology: [
      'Built Python-based ETL and data quality validation scripts across three years of historical records.',
      'Standardized supplier identifiers and reconciled discrepancies across Excel and transactional extracts.',
      'Developed Power BI dashboards tracking supplier performance, seasonality curves, and cost efficiency.',
    ],
    techStack: ['Python', 'Power BI', 'Excel', 'ETL'],
    findings: [
      'Unified 3 years of historical data across 20+ suppliers into consistent KPI scorecards.',
      'Highlighted seasonal procurement spikes and supplier cost-efficiency differences.',
    ],
    metrics: [
      { label: 'Historical Span', value: '3 Years' },
      { label: 'Suppliers Tracked', value: '20+' },
      { label: 'Pipeline', value: 'Python ETL -> Power BI' },
    ],
    limitations: [
      'Internal dataset and live vendor scorecards remain offline/proprietary and are not published.',
    ],
  },
  {
    id: 'realtime-traffic-forecasting',
    title: 'Real-Time Traffic Time-Series Forecasting',
    subtitle: 'Deep Learning · LSTM Sequential Dependency & Anomaly Investigation',
    categories: ['Deep Learning', 'Time-Series Forecasting'],
    coverTheme: 'traffic',
    status: 'Documented Portfolio Project',
    isBriefOnly: false,
    businessProblem:
      'Urban traffic flows exhibit non-linear sequential dependencies and sudden anomalies that simple linear baselines struggle to capture.',
    objective:
      'Develop an LSTM neural network to model sequential traffic patterns, investigate anomalies, and evaluate forecasting behavior.',
    methodology: [
      'Structured historical traffic observations into sliding-window sequences for supervised LSTM training.',
      'Built and trained a TensorFlow / Keras LSTM forecasting architecture.',
      'Investigated traffic anomalies and evaluated forecasting error behavior across test sequences.',
    ],
    techStack: ['Python', 'TensorFlow', 'Keras', 'LSTM'],
    findings: [
      'Captured sequential temporal dependencies and flagged anomalous traffic spikes during evaluation.',
    ],
    metrics: [
      { label: 'Architecture', value: 'LSTM' },
      { label: 'Framework', value: 'TensorFlow / Keras' },
      { label: 'Scope', value: 'Offline Evaluation' },
    ],
    limitations: [
      'Offline modeling and evaluation study only; no live production traffic system deployment is claimed.',
    ],
  },
];

export const BRIEF_ONLY_PROJECTS: ProjectItem[] = [
  {
    id: 'telecom-churn-prediction',
    title: 'Telecom Customer Churn Prediction',
    subtitle: 'Training Case Study · Implementation Evidence Pending',
    categories: ['Business Analytics', 'Machine Learning'],
    coverTheme: 'churn',
    status: 'Training Case Study — Implementation Pending',
    isBriefOnly: true,
    businessProblem:
      'Telecom operators lose recurring revenue when at-risk subscribers churn before retention outreach.',
    objective:
      'Investigate factors associated with customer churn, develop churn risk scores, and support retention campaign planning.',
    datasetOverview: 'Supplied training brief describes 4,617 subscriber records and a binary churn prediction task.',
    methodology: [
      'Proposed methods: EDA on tenure/plan/usage drivers, class-imbalance handling, and binary risk scoring.',
      'Potential evaluation metrics: Precision, Recall, F1-score, ROC-AUC, and confusion matrix analysis.',
    ],
    techStack: ['Python', 'Pandas', 'Scikit-learn (Proposed)'],
    findings: ['Training case study brief documented; completed implementation notebooks are pending publication.'],
    limitations: ['Metrics and model artifacts are not claimed until completed notebooks confirm implementation.'],
  },
  {
    id: 'credit-risk-prediction',
    title: 'Credit Risk Prediction',
    subtitle: 'Financial Analytics · Training Case Study (Implementation Pending)',
    categories: ['Financial Analytics', 'Machine Learning'],
    coverTheme: 'credit',
    status: 'Training Case Study — Implementation Pending',
    isBriefOnly: true,
    businessProblem:
      'Lending institutions require structured risk segmentation to evaluate default likelihood across applicant accounts and repayment histories.',
    objective:
      'Analyze historical customer accounts, credit inquiries, payment behavior, and anonymized demographic information to estimate credit risk.',
    methodology: [
      'Potential analytical areas: credit utilization ratios, payment history, days past due (DPD), feature engineering, risk segmentation, Gini coefficient, and rank-order analysis.',
    ],
    techStack: ['Python', 'Financial Risk Modeling', 'Scikit-learn (Proposed)'],
    findings: [
      'Training case study scoped; no achieved model accuracy or benchmark from the brief is claimed as personal performance.',
    ],
    limitations: ['Implementation evidence pending; benchmark metrics in training briefs are excluded.'],
  },
  {
    id: 'sales-effectiveness-lead-scoring',
    title: 'Sales Effectiveness and Lead Scoring',
    subtitle: 'Sales Analytics · Training Case Study (Implementation Pending)',
    categories: ['Business Analytics', 'Data Analytics'],
    coverTheme: 'leads',
    status: 'Training Case Study — Implementation Pending',
    isBriefOnly: true,
    businessProblem:
      'Sales teams spend disproportionate effort on low-intent inquiries when leads are not prioritized systematically.',
    objective:
      'Investigate sales lead quality and develop an approach to distinguish high-potential and low-potential leads.',
    datasetOverview: 'Supplied project brief describes 7,422 lead records.',
    methodology: [
      'Potential business value areas: lead prioritization, sales resource allocation, conversion funnel analysis, and data-driven sales planning.',
    ],
    techStack: ['Python', 'Pandas', 'Classification Modeling (Proposed)'],
    findings: ['Training case study scoped; completed notebook evidence pending.'],
    limitations: ['Conversion lift and model metrics are not reported prior to implementation.'],
  },
  {
    id: 'monthly-air-temperature-forecasting',
    title: 'Monthly Air Temperature Forecasting',
    subtitle: 'Time-Series Analysis · Training Case Study (Implementation Pending)',
    categories: ['Time-Series Forecasting', 'Data Analytics'],
    coverTheme: 'temperature',
    status: 'Training Case Study — Implementation Pending',
    isBriefOnly: true,
    businessProblem:
      'Long-horizon environmental planning relies on modeling seasonal cycles and multi-year temperature trends accurately.',
    objective:
      'Forecast future monthly mean air temperatures using historical monthly temperature observations.',
    methodology: [
      'Potential methods: time-series visualization, seasonality decomposition, chronological train-test splits, forecasting models, and MAE/RMSE evaluation.',
    ],
    techStack: ['Python', 'Statsmodels', 'Time-Series Forecasting (Proposed)'],
    findings: ['Training case study scoped; completed implementation notebooks pending.'],
    limitations: ['Forecast error metrics (MAE/RMSE) await verified notebook execution.'],
  },
  {
    id: 'pneumonia-chest-xray',
    title: 'Pneumonia Chest X-Ray Classification',
    subtitle: 'Healthcare AI · Educational Training Case Study (Implementation Pending)',
    categories: ['Deep Learning', 'Computer Vision'],
    coverTheme: 'xray',
    status: 'Training Case Study — Implementation Pending',
    isBriefOnly: true,
    businessProblem:
      'Automated screening workflows explore whether convolutional neural networks can distinguish normal vs pneumonia chest radiographs.',
    objective:
      'Develop an educational image classification approach to distinguish chest X-ray images with and without pneumonia.',
    methodology: [
      'Proposed workflow: medical image preprocessing, data augmentation, transfer-learning CNN evaluation, and recall-focused error review.',
    ],
    techStack: ['Python', 'TensorFlow / Keras (Proposed)'],
    findings: ['Training case study scoped; implementation evidence pending.'],
    limitations: ['Not trained or validated for clinical workflows.'],
    specialNotice: 'Research and educational project only. Not a clinically validated diagnostic tool.',
  },
  {
    id: 'cats-dogs-classification',
    title: 'Cats and Dogs Image Classification',
    subtitle: 'Computer Vision · Training Case Study (Implementation Pending)',
    categories: ['Computer Vision', 'Deep Learning'],
    coverTheme: 'catsdogs',
    status: 'Training Case Study — Implementation Pending',
    isBriefOnly: true,
    businessProblem:
      'Binary visual classification benchmarks core CNN generalization under varying poses, lighting, and backgrounds.',
    objective: 'Classify input images into cat or dog categories.',
    methodology: [
      'Potential methodology: image preprocessing, image augmentation, neural network training, validation & evaluation, and prediction visualization.',
    ],
    techStack: ['Python', 'TensorFlow / Keras (Proposed)'],
    findings: ['Training case study scoped; implementation evidence pending.'],
    limitations: ['Implementation notebook pending publication.'],
  },
];
