import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import fs from 'node:fs';
import path from 'node:path';
import { PROFILE } from '../src/data/profile';
import { BRIEF_ONLY_PROJECTS, COMPLETED_PROJECTS } from '../src/data/projects';
import { CERTIFICATES } from '../src/data/certificates';
import { answerPortfolioQuestion } from '../src/utils/portfolioQa';
import { Projects } from '../src/components/Projects/Projects';
import { Contact } from '../src/components/Contact/Contact';
import { assetUrl } from '../src/utils/assets';

describe('Portfolio Data & Privacy Integrity', () => {
  it('contains verified factual profile details without private phone leaks', () => {
    expect(PROFILE.fullName).toBe('Rohit Khandsole');
    expect(PROFILE.email).toBe('rohitkhandsole@gmail.com');
    expect(JSON.stringify(PROFILE)).not.toMatch(/\b9\d{9}\b/);
  });

  it('keeps brief-only projects separated from completed projects', () => {
    expect(COMPLETED_PROJECTS.every((p) => !p.isBriefOnly)).toBe(true);
    expect(BRIEF_ONLY_PROJECTS.every((p) => p.isBriefOnly)).toBe(true);
    expect(COMPLETED_PROJECTS.length).toBe(8);
    expect(BRIEF_ONLY_PROJECTS.length).toBe(6);
  });

  it('ensures all referenced resume and certificate files exist in public/', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    expect(fs.existsSync(path.join(publicDir, PROFILE.resumePath))).toBe(true);
    for (const cert of CERTIFICATES) {
      expect(fs.existsSync(path.join(publicDir, cert.pdfPath))).toBe(true);
      expect(fs.existsSync(path.join(publicDir, cert.thumbnailPath))).toBe(true);
    }
  });

  it('never leaks database credentials or private codes in src/', () => {
    const secretPatterns = [
      /mysql\+pymysql/i,
      /MYSQL_CONFIG/,
      /password\s*[:=]\s*["'][^"']+["']/i,
      /BEGIN\s+(RSA\s+)?PRIVATE\s+KEY/,
      /\b9\d{9}\b/,
    ];
    const srcFiles = fs.readdirSync(path.resolve(process.cwd(), 'src'), {
      recursive: true,
    }) as string[];
    for (const rel of srcFiles) {
      const full = path.join(process.cwd(), 'src', rel);
      if (fs.statSync(full).isFile()) {
        const text = fs.readFileSync(full, 'utf8');
        for (const pattern of secretPatterns) {
          expect(text).not.toMatch(pattern);
        }
      }
    }
  });

  it('resolves relative asset URLs safely for GitHub Pages subpaths', () => {
    expect(assetUrl('assets/resume/Rohit_Khandsole_Resume.pdf')).toMatch(
      /assets\/resume\/Rohit_Khandsole_Resume\.pdf$/
    );
  });
});

describe('Interactive Components', () => {
  it('filters projects by category and search query', () => {
    render(<Projects reducedMotion />);
    const search = screen.getByPlaceholderText(/Search projects/i);
    fireEvent.change(search, { target: { value: 'Portuguese Bank' } });
    expect(screen.getByText('Portuguese Bank Marketing Prediction')).toBeInTheDocument();
    expect(screen.queryByText('House Price Prediction')).not.toBeInTheDocument();
  });

  it('validates contact form fields before submission', () => {
    render(<Contact reducedMotion />);
    fireEvent.click(screen.getByRole('button', { name: /Compose Email/i }));
    expect(screen.getByText(/Please enter your name/i)).toBeInTheDocument();
    expect(screen.getByText(/Please enter a valid email address/i)).toBeInTheDocument();
  });

  it('answers portfolio assistant queries strictly from verified data', () => {
    const ans = answerPortfolioQuestion('What is his educational background?');
    expect(ans).toContain('8.68');
    expect(ans).toContain('MGM Institute of Management and Research');
  });
});
