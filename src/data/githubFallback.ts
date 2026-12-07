export interface GitHubRepoSummary {
  name: string;
  title: string;
  description: string;
  language: string;
  updatedAt: string;
  url: string;
  highlights: string[];
}

export const GITHUB_FALLBACK_REPOS: GitHubRepoSummary[] = [
  {
    name: 'ABC_Tech_Internship_Project',
    title: 'ABC Tech ITSM ML Project',
    description:
      'End-to-end ITIL incident analytics (~46,606 tickets): P1/P2 priority prediction (ROC-AUC 0.9514), SARIMA volume forecasting, auto-tagging, and RFC risk ranking.',
    language: 'Jupyter Notebook',
    updatedAt: '2026-11-19',
    url: 'https://github.com/Rohitkhandsole/ABC_Tech_Internship_Project',
    highlights: ['Scikit-learn', 'SARIMA', 'Leakage Prevention'],
  },
  {
    name: 'PUBG_Game_Winner_Prediction_CDS',
    title: 'PUBG Game Winner Prediction',
    description:
      'Repository initialized for analyzing player gameplay statistics and match placement prediction. Implementation notebooks pending upload.',
    language: 'Python (Pending)',
    updatedAt: '2026-11-12',
    url: 'https://github.com/Rohitkhandsole/PUBG_Game_Winner_Prediction_CDS',
    highlights: ['Gaming Analytics', 'Repo Initialized'],
  },
  {
    name: 'RiceLeaf_Disease_Detection_CDS',
    title: 'Rice Leaf Disease Detection',
    description:
      'Educational computer vision benchmark comparing MobileNetV2 transfer learning (83.33% test accuracy), HOG+SVM, and a custom CNN across 119 leaf images.',
    language: 'Jupyter Notebook',
    updatedAt: '2026-11-09',
    url: 'https://github.com/Rohitkhandsole/RiceLeaf_Disease_Detection_CDS',
    highlights: ['TensorFlow', 'MobileNetV2', 'Computer Vision'],
  },
  {
    name: 'HousePricePrediction_Project_CDS',
    title: 'House Price Prediction',
    description:
      'Ames residential valuation pipeline (1,460 records) comparing 6 regressors with log-target transforms (Linear Regression R² 0.9325, RMSE $22,762).',
    language: 'Jupyter Notebook',
    updatedAt: '2026-11-02',
    url: 'https://github.com/Rohitkhandsole/HousePricePrediction_Project_CDS',
    highlights: ['Regression', 'Feature Engineering', 'Permutation Importance'],
  },
  {
    name: 'Portuguese_Bank_Project_CDS',
    title: 'Portuguese Bank Marketing Prediction',
    description:
      'Pre-call term-deposit subscription propensity model (41,188 records) excluding call duration to prevent leakage (Random Forest ROC-AUC 0.8070, PR-AUC 0.4910).',
    language: 'Jupyter Notebook',
    updatedAt: '2026-10-31',
    url: 'https://github.com/Rohitkhandsole/Portuguese_Bank_Project_CDS',
    highlights: ['Banking Analytics', 'PR-AUC', 'Threshold Analysis'],
  },
];
