import { CERTIFICATES } from '../data/certificates';
import { EDUCATION } from '../data/education';
import { EXPERIENCES } from '../data/experience';
import { PROFILE } from '../data/profile';
import { COMPLETED_PROJECTS } from '../data/projects';
import { SKILL_CATEGORIES } from '../data/skills';

export function answerPortfolioQuestion(raw: string): string {
  const q = raw.toLowerCase();

  if (q.includes('skill') || q.includes('python') || q.includes('sql') || q.includes('tool')) {
    const core = SKILL_CATEGORIES.filter((c) => !c.isLearningInterest)
      .map((c) => `${c.title}: ${c.skills.slice(0, 4).map((s) => s.name).join(', ')}`)
      .join(' | ');
    return `Verified technical skills include ${core}. Learning interests include Financial Analytics, Generative AI, Agentic AI, LLMs, RAG, LangChain, and LangGraph.`;
  }

  if (
    q.includes('educat') ||
    q.includes('mba') ||
    q.includes('bcom') ||
    q.includes('cgpa') ||
    q.includes('degree')
  ) {
    return EDUCATION.map(
      (e) =>
        `${e.degree}${e.specialization ? ` (${e.specialization})` : ''} — ${e.institution}, ${e.completion}, CGPA ${e.cgpa}`
    ).join('. ');
  }

  if (q.includes('intern') || q.includes('experi') || q.includes('rubixe') || q.includes('mk')) {
    return EXPERIENCES.map(
      (e) => `${e.position} at ${e.company} (${e.duration}, ${e.location})`
    ).join('; ');
  }

  if (
    q.includes('project') ||
    q.includes('machine learning') ||
    q.includes('ml') ||
    q.includes('github')
  ) {
    const titles = COMPLETED_PROJECTS.map((p) => p.title).join(', ');
    return `Completed & documented projects: ${titles}. Five public GitHub repositories are linked in the Projects and GitHub sections, alongside six brief-only training case studies marked as implementation pending.`;
  }

  if (q.includes('certif') || q.includes('deloitte') || q.includes('nptel') || q.includes('iabac')) {
    return `Verified certificates: ${CERTIFICATES.map((c) => `${c.title} (${c.organization}, ${c.completionDate})`).join('; ')}.`;
  }

  if (q.includes('resume') || q.includes('cv') || q.includes('download')) {
    return 'You can download the public-safe resume PDF (Rohit_Khandsole_Resume.pdf) from the top navigation bar, Hero section, or the Resume section (#resume).';
  }

  if (q.includes('contact') || q.includes('email') || q.includes('linkedin') || q.includes('hire')) {
    return `Contact Rohit at ${PROFILE.email} (Pune, Maharashtra, India), LinkedIn (${PROFILE.linkedin}), or GitHub (${PROFILE.github}). He is open to relevant full-time opportunities.`;
  }

  return `I answer strictly from Rohit's verified portfolio data. Try asking about his technical skills, education (MBA 8.68 CGPA), internships (Rubixe & MK e-Tech), machine learning projects, certifications, resume, or contact details.`;
}
