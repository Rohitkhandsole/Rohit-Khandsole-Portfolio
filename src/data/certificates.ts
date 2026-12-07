export interface CertificateItem {
  id: string;
  title: string;
  organization: string;
  completionDate: string;
  duration?: string;
  credentialType: string;
  awardOrScore?: string;
  practicalTasks?: string[];
  pdfPath: string;
  thumbnailPath: string;
  privacyNote: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'iabac-ds-foundation',
    title: 'Data Science Foundation',
    organization: 'International Association of Business Analytics Certification (IABAC)',
    completionDate: 'Effective October 16, 2026',
    credentialType: 'Professional Foundation Certification',
    pdfPath: 'assets/certificates/iabac-data-science-foundation.pdf',
    thumbnailPath: 'assets/certificates/thumbs/iabac-data-science-foundation.png',
    privacyNote: 'Public copy with candidate number, certificate number, and verification QR redacted.',
  },
  {
    id: 'deloitte-forage',
    title: 'Data Analytics Job Simulation',
    organization: 'Deloitte (through Forage)',
    completionDate: 'December 4, 2026',
    duration: 'October 2025 – December 2026',
    credentialType: 'Virtual Job Simulation (not professional employment at Deloitte)',
    practicalTasks: ['Data Analysis', 'Forensic Technology'],
    pdfPath: 'assets/certificates/deloitte-data-analytics-forage.pdf',
    thumbnailPath: 'assets/certificates/thumbs/deloitte-data-analytics-forage.png',
    privacyNote: 'Public copy with enrollment and user verification codes redacted.',
  },
  {
    id: 'nptel-supply-chain',
    title: 'Supply Chain Analytics',
    organization: 'NPTEL / Indian Institute of Technology Roorkee',
    completionDate: 'February – April 2026',
    duration: '8 weeks (3 credits recommended)',
    credentialType: 'NPTEL Online Certification',
    awardOrScore: 'Elite · 63% (Assignments 25/25, Proctored Exam 37.76/75)',
    pdfPath: 'assets/certificates/nptel-supply-chain-analytics.pdf',
    thumbnailPath: 'assets/certificates/thumbs/nptel-supply-chain-analytics.png',
    privacyNote: 'Public copy with NPTEL roll number, QR code, and candidate photo redacted.',
  },
  {
    id: 'nptel-operations-revenue',
    title: 'Operations and Revenue Analytics',
    organization: 'NPTEL / Indian Institute of Technology Roorkee',
    completionDate: 'February – April 2026',
    duration: '8 weeks (3 credits recommended)',
    credentialType: 'NPTEL Online Certification',
    awardOrScore: 'Elite · 63% (Assignments 21.25/25, Proctored Exam 42/75)',
    pdfPath: 'assets/certificates/nptel-operations-revenue-analytics.pdf',
    thumbnailPath: 'assets/certificates/thumbs/nptel-operations-revenue-analytics.png',
    privacyNote: 'Public copy with NPTEL roll number, QR code, and candidate photo redacted.',
  },
  {
    id: 'simplilearn-python-3x',
    title: 'Programming with Python 3.X',
    organization: 'Simplilearn SkillUP',
    completionDate: 'January 26, 2026',
    credentialType: 'Certificate of Completion',
    pdfPath: 'assets/certificates/programming-with-python-3x.pdf',
    thumbnailPath: 'assets/certificates/thumbs/programming-with-python-3x.png',
    privacyNote: 'Public copy with certificate code redacted.',
  },
];
