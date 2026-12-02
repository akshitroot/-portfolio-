import type {
  CertificateAttachment,
  ProjectCategoryFilter,
  ProjectItem,
} from '../config/portfolioConfig';

export interface ContactFormData {
  fullName: string;
  email: string;
  subject: string;
  company: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormData, string>>;
}

export interface ConfiguredSocialLink {
  id: 'github' | 'linkedin' | 'email' | 'instagram';
  label: string;
  href: string;
  external: boolean;
}

export interface GitHubRepoSummary {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  topics?: string[];
  homepage?: string | null;
  fork: boolean;
  archived: boolean;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const MAX_MESSAGE_LENGTH = 2000;
export const MIN_MESSAGE_LENGTH = 10;

export function isValidHttpUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

export function isFormspreeEndpointConfigured(endpoint: string): boolean {
  const trimmed = endpoint.trim();
  if (!isValidHttpUrl(trimmed)) return false;
  if (trimmed.includes('YOUR_FORM_ID')) return false;
  try {
    const parsed = new URL(trimmed);
    return (
      parsed.hostname.endsWith('formspree.io') &&
      /^\/f\/[A-Za-z0-9_-]{4,}$/.test(parsed.pathname)
    );
  } catch {
    return false;
  }
}

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategoryFilter,
): ProjectItem[] {
  if (category === 'All Projects') {
    return projects;
  }
  return projects.filter((project) => project.filterGroups.includes(category));
}

export function getProjectExternalLinks(project: ProjectItem): {
  githubUrl: string | null;
  liveUrl: string | null;
} {
  return {
    githubUrl: isValidHttpUrl(project.githubUrl) ? project.githubUrl.trim() : null,
    liveUrl: isValidHttpUrl(project.liveUrl) ? project.liveUrl.trim() : null,
  };
}

export function getConfiguredSocialLinks(
  socials: { github: string; linkedin: string; instagram: string },
  email: string,
): ConfiguredSocialLink[] {
  const links: ConfiguredSocialLink[] = [];

  if (isValidHttpUrl(socials.github)) {
    links.push({
      id: 'github',
      label: 'GitHub',
      href: socials.github.trim(),
      external: true,
    });
  }
  if (isValidHttpUrl(socials.linkedin)) {
    links.push({
      id: 'linkedin',
      label: 'LinkedIn',
      href: socials.linkedin.trim(),
      external: true,
    });
  }
  if (isValidEmail(email)) {
    links.push({
      id: 'email',
      label: 'Email',
      href: `mailto:${email.trim()}`,
      external: false,
    });
  }
  if (isValidHttpUrl(socials.instagram)) {
    links.push({
      id: 'instagram',
      label: 'Instagram',
      href: socials.instagram.trim(),
      external: true,
    });
  }

  return links;
}

export function validateContactForm(
  data: ContactFormData,
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormData, string>> = {};

  if (data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  } else if (data.fullName.trim().length > 120) {
    errors.fullName = 'Full name must be 120 characters or fewer.';
  }

  if (!data.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!data.subject.trim()) {
    errors.subject = 'Please select a subject.';
  }

  if (data.company.trim().length > 120) {
    errors.company = 'Company or organization must be 120 characters or fewer.';
  }

  const trimmedMessage = data.message.trim();
  if (trimmedMessage.length < MIN_MESSAGE_LENGTH) {
    errors.message = `Please enter a message of at least ${MIN_MESSAGE_LENGTH} characters.`;
  } else if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    errors.message = `Please keep your message under ${MAX_MESSAGE_LENGTH} characters.`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

function normalizeRepoKey(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]/g, '');
}

function inferFilterGroupsFromRepo(
  repo: GitHubRepoSummary,
): Exclude<ProjectCategoryFilter, 'All Projects'>[] {
  const haystack = `${repo.name} ${repo.description ?? ''} ${(repo.topics ?? []).join(' ')} ${repo.language ?? ''}`.toLowerCase();
  const groups = new Set<Exclude<ProjectCategoryFilter, 'All Projects'>>();

  if (/(cyber|security|hack|firewall|pentest|audit|hash|vuln|exploit)/.test(haystack)) {
    groups.add('Cybersecurity');
  }
  if (/(ai|llm|agent|assistant|ml|neural|gpt|gemini)/.test(haystack)) {
    groups.add('Artificial Intelligence');
  }
  if (/(vision|face|opencv|mediapipe|gesture|camera)/.test(haystack)) {
    groups.add('Computer Vision');
  }
  if (/(network|proxy|packet|tcp|firewall|scapy|dns)/.test(haystack)) {
    groups.add('Networking');
  }
  if (/(cloud|storage|drive|bucket|vault|file)/.test(haystack)) {
    groups.add('Cloud & Storage');
  }
  if (
    groups.size === 0 ||
    /(web|react|next|typescript|javascript|html|vercel|app)/.test(haystack)
  ) {
    groups.add('Web Applications');
  }

  return Array.from(groups);
}

/**
 * Merges live public GitHub repository metadata onto manually curated projects
 * without duplicating entries or overwriting manually crafted copy/live URLs,
 * and appends additional original public repositories (excluding forks, archived
 * repos, and the GitHub profile README repository).
 */
export function mergeGitHubRepositories(
  curatedProjects: ProjectItem[],
  repos: GitHubRepoSummary[],
  githubUsername: string,
): ProjectItem[] {
  const normalizedUsername = normalizeRepoKey(githubUsername);
  const eligibleRepos = repos.filter(
    (repo) =>
      !repo.fork &&
      !repo.archived &&
      normalizeRepoKey(repo.name) !== normalizedUsername &&
      isValidHttpUrl(repo.html_url),
  );

  const matchedRepoNames = new Set<string>();

  const hydratedCurated = curatedProjects.map((project) => {
    const targetKey = project.githubRepoName
      ? normalizeRepoKey(project.githubRepoName)
      : normalizeRepoKey(project.shortName ?? project.name);

    const match = eligibleRepos.find((repo) => {
      if (project.githubRepoName) {
        return (
          repo.name.toLowerCase() === project.githubRepoName.toLowerCase() ||
          normalizeRepoKey(repo.name) === targetKey
        );
      }
      return normalizeRepoKey(repo.name) === targetKey;
    });

    if (!match) {
      return project;
    }

    matchedRepoNames.add(match.name.toLowerCase());

    const mergedTopics = (match.topics ?? [])
      .filter((t) => Boolean(t.trim()))
      .slice(0, 4);

    const existingLower = new Set(
      project.technologies.map((t) => t.toLowerCase()),
    );
    const extraTech: string[] = [];
    if (match.language && !existingLower.has(match.language.toLowerCase())) {
      extraTech.push(match.language);
      existingLower.add(match.language.toLowerCase());
    }
    for (const topic of mergedTopics) {
      if (!existingLower.has(topic.toLowerCase())) {
        extraTech.push(topic);
        existingLower.add(topic.toLowerCase());
      }
    }

    return {
      ...project,
      githubUrl: project.githubUrl || match.html_url,
      liveUrl:
        project.liveUrl ||
        (match.homepage && isValidHttpUrl(match.homepage)
          ? match.homepage.trim()
          : ''),
      technologies: [...project.technologies, ...extraTech],
      stars: match.stargazers_count,
      forks: match.forks_count,
      updatedAt: match.updated_at,
    };
  });

  const additionalProjects: ProjectItem[] = [];
  let nextIndex = hydratedCurated.length + 1;

  for (const repo of eligibleRepos) {
    if (matchedRepoNames.has(repo.name.toLowerCase())) {
      continue;
    }
    const cleanTitle = repo.name
      .replace(/[-_]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    const filterGroups = inferFilterGroupsFromRepo(repo);
    const technologies = [
      ...(repo.language ? [repo.language] : []),
      ...(repo.topics ?? []).slice(0, 5),
    ];

    additionalProjects.push({
      id: `gh-${repo.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      number: String(nextIndex).padStart(2, '0'),
      name: cleanTitle || repo.name,
      category: repo.language ? `${repo.language} Repository` : 'Public Repository',
      filterGroups,
      status: 'Public Repository',
      visualId: 'github-generic',
      previewBadge: 'GitHub Repository',
      description:
        repo.description?.trim() ||
        'Publicly available software repository maintained on GitHub by Akshit.',
      overview:
        repo.description?.trim() ||
        'Publicly accessible GitHub repository retrieved directly from Akshit’s public GitHub profile.',
      purpose:
        'Explore the live public repository on GitHub for full source code, commit history and documentation.',
      technicalApproach: repo.language
        ? `Primary language detected on GitHub: ${repo.language}.`
        : 'Public open-source repository hosted on GitHub.',
      keyFeatures: [
        'Publicly accessible GitHub repository',
        ...(repo.language ? [`Primary language: ${repo.language}`] : []),
        ...(repo.homepage && isValidHttpUrl(repo.homepage)
          ? ['Includes deployed project homepage']
          : []),
      ],
      technologies: technologies.length > 0 ? technologies : ['GitHub'],
      githubRepoName: repo.name,
      githubUrl: repo.html_url,
      liveUrl:
        repo.homepage && isValidHttpUrl(repo.homepage)
          ? repo.homepage.trim()
          : '',
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      updatedAt: repo.updated_at,
      fromGitHubApi: true,
    });
    nextIndex += 1;
  }

  return [...hydratedCurated, ...additionalProjects];
}

export function formatShortDate(isoDate?: string): string | null {
  if (!isoDate) return null;
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  });
}

function isValidLocalOrHttpAsset(value?: string): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('./') || trimmed.startsWith('/')) {
    return trimmed;
  }
  return isValidHttpUrl(trimmed) ? trimmed : null;
}

export interface AvailableCertificateActions {
  hasAny: boolean;
  previewUrl: string | null;
  pdfUrl: string | null;
  verificationUrl: string | null;
}

export function getAvailableCertificateActions(
  certificate?: CertificateAttachment,
): AvailableCertificateActions {
  const previewUrl = isValidLocalOrHttpAsset(certificate?.previewUrl);
  const pdfUrl = isValidLocalOrHttpAsset(certificate?.pdfUrl);
  const verificationUrl =
    certificate?.verificationUrl && isValidHttpUrl(certificate.verificationUrl)
      ? certificate.verificationUrl.trim()
      : null;

  return {
    hasAny: Boolean(previewUrl || pdfUrl || verificationUrl),
    previewUrl,
    pdfUrl,
    verificationUrl,
  };
}
