import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import {
  filterProjectsByCategory,
  getAvailableCertificateActions,
  getConfiguredSocialLinks,
  getProjectExternalLinks,
  isFormspreeEndpointConfigured,
  mergeGitHubRepositories,
  validateContactForm,
  type GitHubRepoSummary,
} from './portfolioLogic';

test('PORTFOLIO_CONFIG contains all 12 curated projects including Zoya AI, ForgeCrack, and Sky Whisper AI', () => {
  const all = filterProjectsByCategory(
    PORTFOLIO_CONFIG.projects,
    'All Projects',
  );
  assert.equal(all.length, 12);
  assert.equal(all[0]?.name, 'Zoya AI Assistant');
  assert.equal(all[0]?.liveUrl, 'https://zoya-assistant-iota-opal.vercel.app/');
  assert.equal(all[1]?.name, 'ForgeCrack');
  assert.equal(all[11]?.number, '12');
  assert.equal(all[11]?.name, 'Sky Whisper AI');
  assert.equal(all[11]?.liveUrl, 'https://clearskies-ai.lovable.app/');
  assert.equal(all[11]?.githubUrl, '');
  assert.equal(all[11]?.primaryCtaLabel, 'Launch Sky Whisper AI');
  assert.equal(all[11]?.status, 'Live Project');
  assert.deepEqual(all[11]?.technologies, [
    'Lovable AI',
    'Vibe Coding',
    'AI-Assisted Development',
    'Web Application',
    'Weather Application',
    'UI/UX',
  ]);
});

test('filterProjectsByCategory works across all 7 V2 categories', () => {
  assert.equal(
    filterProjectsByCategory(PORTFOLIO_CONFIG.projects, 'Cybersecurity').length,
    6,
  );
  assert.equal(
    filterProjectsByCategory(
      PORTFOLIO_CONFIG.projects,
      'Artificial Intelligence',
    ).length,
    3,
  );
  assert.equal(
    filterProjectsByCategory(PORTFOLIO_CONFIG.projects, 'Computer Vision')
      .length,
    2,
  );
  const webApps = filterProjectsByCategory(
    PORTFOLIO_CONFIG.projects,
    'Web Applications',
  );
  assert.equal(webApps.length, 6);
  assert.ok(webApps.some((p) => p.id === 'sky-whisper-ai'));
  assert.equal(
    filterProjectsByCategory(PORTFOLIO_CONFIG.projects, 'Networking').length,
    3,
  );
  assert.equal(
    filterProjectsByCategory(PORTFOLIO_CONFIG.projects, 'Cloud & Storage')
      .length,
    1,
  );
});

test('mergeGitHubRepositories hydrates curated repos, excludes forks/profile repo, and appends novel public repos', () => {
  const sampleRepos: GitHubRepoSummary[] = [
    {
      name: 'akshitroot',
      html_url: 'https://github.com/akshitroot/akshitroot',
      description: 'Profile repo',
      language: null,
      fork: false,
      archived: false,
      stargazers_count: 0,
      forks_count: 0,
      updated_at: '2026-11-12T05:20:51Z',
    },
    {
      name: 'wormhole-suite',
      html_url: 'https://github.com/akshitroot/wormhole-suite',
      description: 'Original repo description',
      language: 'Python',
      topics: ['cli'],
      fork: false,
      archived: false,
      stargazers_count: 4,
      forks_count: 1,
      updated_at: '2026-11-05T08:03:31Z',
    },
    {
      name: 'some-forked-tool',
      html_url: 'https://github.com/akshitroot/some-forked-tool',
      description: 'Forked repo',
      language: 'Go',
      fork: true,
      archived: false,
      stargazers_count: 10,
      forks_count: 2,
      updated_at: '2026-10-01T00:00:00Z',
    },
    {
      name: 'net-probe-cli',
      html_url: 'https://github.com/akshitroot/net-probe-cli',
      description: 'Lightweight TCP diagnostics CLI.',
      language: 'Python',
      topics: ['networking'],
      fork: false,
      archived: false,
      stargazers_count: 3,
      forks_count: 0,
      updated_at: '2026-11-10T00:00:00Z',
    },
  ];

  const merged = mergeGitHubRepositories(
    PORTFOLIO_CONFIG.projects,
    sampleRepos,
    'akshitroot',
  );

  // 12 curated + 1 novel public repo (akshitroot & fork excluded, wormhole-suite deduplicated)
  assert.equal(merged.length, 13);

  const wormhole = merged.find((p) => p.id === 'wormhole-suite');
  assert.ok(wormhole);
  assert.equal(wormhole.stars, 4);
  assert.equal(wormhole.forks, 1);
  // Curated description must be preserved
  assert.ok(wormhole.description.includes('Python-based collection of utilities'));

  const extra = merged.find((p) => p.githubRepoName === 'net-probe-cli');
  assert.ok(extra);
  assert.equal(extra.number, '13');
  assert.equal(extra.fromGitHubApi, true);
  assert.ok(extra.filterGroups.includes('Networking'));
});

test('validateContactForm validates required fields, optional company, and message bounds', () => {
  const invalid = validateContactForm({
    fullName: '',
    email: 'bad-email',
    subject: '',
    company: '',
    message: 'short',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.subject);
  assert.ok(invalid.errors.message);
  assert.equal(invalid.errors.company, undefined);

  const valid = validateContactForm({
    fullName: 'Rohan Verma',
    email: 'rohan@example.com',
    subject: 'Cybersecurity Collaboration',
    company: 'Himalayan Sec Labs',
    message: 'Interested in collaborating on NEXUS Firewall testing.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('isFormspreeEndpointConfigured rejects placeholder and accepts real Formspree form URLs', () => {
  assert.equal(
    isFormspreeEndpointConfigured('https://formspree.io/f/YOUR_FORM_ID'),
    false,
  );
  assert.equal(isFormspreeEndpointConfigured(''), false);
  assert.equal(
    isFormspreeEndpointConfigured('https://example.com/f/abc12345'),
    false,
  );
  assert.equal(
    isFormspreeEndpointConfigured('https://formspree.io/f/xayz1234'),
    true,
  );
});

test('configured socials expose real GitHub, LinkedIn, and Email links', () => {
  const socials = getConfiguredSocialLinks(
    PORTFOLIO_CONFIG.socials,
    PORTFOLIO_CONFIG.contact.email,
  );
  assert.deepEqual(
    socials.map((s) => s.id),
    ['github', 'linkedin', 'email'],
  );

  const zoyaLinks = getProjectExternalLinks(PORTFOLIO_CONFIG.projects[0]!);
  assert.equal(
    zoyaLinks.liveUrl,
    'https://zoya-assistant-iota-opal.vercel.app/',
  );
  assert.equal(zoyaLinks.githubUrl, null);
});

test('personal display branding uses Akshit & A monogram while preserving akshitroot contact details and URLs', () => {
  assert.equal(PORTFOLIO_CONFIG.brand.monogram, 'A');
  assert.equal(PORTFOLIO_CONFIG.brand.wordmarkLeft, 'Akshit');
  assert.equal(PORTFOLIO_CONFIG.brand.wordmarkRight, '');
  assert.equal(PORTFOLIO_CONFIG.profile.fullName, 'Akshit');
  assert.equal(PORTFOLIO_CONFIG.profile.heroLine1, "Hi, I'm Akshit.");
  assert.equal(PORTFOLIO_CONFIG.profile.resumeDownloadFilename, 'Akshit_Resume.png');
  assert.equal(
    PORTFOLIO_CONFIG.profile.resumePath,
    './assets/aistudio/Grey_Monotone_Resume__1__dc0b730f.png',
  );
  assert.equal(
    PORTFOLIO_CONFIG.profile.portraitPath,
    './assets/akshit-profile.webp',
  );
  assert.equal(PORTFOLIO_CONFIG.profile.details[0]?.value, 'Akshit');
  assert.ok(PORTFOLIO_CONFIG.profile.biography[0]?.startsWith('I am Akshit,'));
  assert.equal(
    PORTFOLIO_CONFIG.profile.biography.some((p) => /akshit\s+root/i.test(p)),
    false,
  );

  // Original contact details, usernames, and URLs must stay intact
  assert.equal(PORTFOLIO_CONFIG.contact.email, 'akshitroot@gmail.com');
  assert.equal(PORTFOLIO_CONFIG.github.username, 'akshitroot');
  assert.equal(PORTFOLIO_CONFIG.github.profileUrl, 'https://github.com/akshitroot');
  assert.equal(
    PORTFOLIO_CONFIG.github.repositoriesUrl,
    'https://github.com/akshitroot?tab=repositories',
  );
  assert.equal(
    PORTFOLIO_CONFIG.github.apiReposEndpoint,
    'https://api.github.com/users/akshitroot/repos?type=owner&sort=updated&per_page=100',
  );
  assert.equal(PORTFOLIO_CONFIG.socials.github, 'https://github.com/akshitroot');
  assert.equal(
    PORTFOLIO_CONFIG.socials.linkedin,
    'https://www.linkedin.com/in/akshitroot/',
  );

  const programmingCard = PORTFOLIO_CONFIG.expertise.find(
    (card) => card.id === 'programming-development',
  );
  assert.deepEqual(programmingCard?.items, [
    'Python',
    'Bash',
    'HTML',
    'SQL',
    'JavaScript',
  ]);
});

test('biography, technical expertise, marquee, and 6 learning labs accurately represent foundational networking, IoT and hardware security skills', () => {
  // Biography reflects authentic educational and internship journey (5 paragraphs, no Akshit Root)
  assert.equal(PORTFOLIO_CONFIG.profile.biography.length, 5);
  assert.ok(
    PORTFOLIO_CONFIG.profile.biography[1]?.includes(
      'ITI qualification in Computer Operator and Programming Assistant (COPA)',
    ),
  );
  assert.ok(
    PORTFOLIO_CONFIG.profile.biography[3]?.includes(
      'Office of the Deputy Commissioner, Dharamshala',
    ),
  );
  assert.ok(
    PORTFOLIO_CONFIG.profile.biography[4]?.includes(
      'IoT, embedded systems and hardware security',
    ),
  );

  // Expertise includes updated Networking card + 2 new IoT & Hardware Security cards (8 total)
  assert.equal(PORTFOLIO_CONFIG.expertise.length, 8);
  const netCard = PORTFOLIO_CONFIG.expertise.find(
    (c) => c.id === 'networking-security',
  );
  assert.equal(netCard?.title, 'Network Fundamentals & Simulation');
  assert.equal(netCard?.skillLevel, 'Foundational / Practical Learning');
  assert.deepEqual(netCard?.subGroup?.items, [
    'Star Topology',
    'Ring Topology',
    'Mesh Topology',
    'Bus Topology',
  ]);

  const iotCard = PORTFOLIO_CONFIG.expertise.find(
    (c) => c.id === 'iot-embedded-systems',
  );
  assert.equal(iotCard?.title, 'IoT & Embedded Systems');
  assert.equal(iotCard?.icon, 'microchip');
  assert.equal(iotCard?.skillLevel, 'Foundational / Learning Experience');
  assert.ok(iotCard?.items.includes('Arduino UNO'));
  assert.ok(iotCard?.items.includes('ESP8266MOD'));
  assert.ok(iotCard?.items.includes('ESP32 fundamentals'));

  const hwCard = PORTFOLIO_CONFIG.expertise.find(
    (c) => c.id === 'hardware-security-wireless',
  );
  assert.equal(hwCard?.title, 'Hardware Security & Wireless Technology');
  assert.equal(hwCard?.skillLevel, 'Foundational / Research and Learning');
  assert.ok(
    hwCard?.subGroup?.items.includes('TP-Link Archer T2U Plus wireless adapter'),
  );

  // Marquee retains original items and includes all requested networking/IoT/embedded technologies
  const marqueeLabels = PORTFOLIO_CONFIG.marqueeSkills.map((s) => s.label);
  for (const required of [
    'Python',
    'Linux',
    'Kali Linux',
    'Parrot OS',
    'Nmap',
    'Burp Suite',
    'Wireshark',
    'Git',
    'Docker',
    'Networking',
    'Cybersecurity',
    'Ethical Hacking',
    'Cisco Packet Tracer',
    'Arduino',
    'ESP8266',
    'ESP32',
    'IoT',
    'RFID',
    'Embedded Systems',
  ]) {
    assert.ok(
      marqueeLabels.includes(required),
      `Expected marquee to include ${required}`,
    );
  }

  // Learning labs are kept strictly separate from the 12 software projects
  assert.equal(PORTFOLIO_CONFIG.projects.length, 12);
  assert.equal(PORTFOLIO_CONFIG.learningLabs.length, 6);
  assert.deepEqual(
    PORTFOLIO_CONFIG.learningLabs.map((l) => l.number),
    ['LAB 01', 'LAB 02', 'LAB 03', 'LAB 04', 'LAB 05', 'LAB 06'],
  );

  // LAB 01 uses the uploaded Cisco Packet Tracer topology illustration & caption
  const lab01 = PORTFOLIO_CONFIG.learningLabs[0];
  assert.equal(
    lab01?.imagePath,
    './assets/aistudio/409552fa-d8ec-4258-9931-fefba5ab6b8e_a26ccf18.png',
  );
  assert.equal(
    lab01?.imageCaption,
    'Recreated illustration of network topology concepts practised during foundational networking training.',
  );

  // LAB 02..06 have no fabricated images and no lab uses green "Live Project" status
  for (const lab of PORTFOLIO_CONFIG.learningLabs.slice(1)) {
    assert.equal(lab.imagePath, undefined);
  }
  for (const lab of PORTFOLIO_CONFIG.learningLabs) {
    assert.notEqual(lab.status, 'Live Project');
    assert.ok(lab.status.toLowerCase().includes('foundational'));
  }

  // LAB 05 specifies the TP-Link Archer T2U Plus USB Wi-Fi adapter
  const lab05 = PORTFOLIO_CONFIG.learningLabs[4];
  assert.equal(lab05?.hardware, 'TP-Link Archer T2U Plus USB Wi-Fi adapter');
});

test('education, professional experience, journey highlights, virtual experience, and certificate helper are structured accurately without fabricated details', () => {
  // 4 individual highlight durations (never summed)
  assert.deepEqual(
    PORTFOLIO_CONFIG.journeyHighlights.map((h) => [h.duration, h.label]),
    [
      ['18 Months', 'Cybersecurity Diploma'],
      ['1 Year', 'Cybersecurity Internship'],
      ['1 Year', 'ITI — COPA'],
      ['1 Month', 'Government Office Internship'],
    ],
  );

  // 4 Education entries in reverse chronological order
  assert.equal(PORTFOLIO_CONFIG.education.length, 4);
  assert.equal(
    PORTFOLIO_CONFIG.education[0]?.qualification,
    'Diploma in Cybersecurity',
  );
  assert.equal(
    PORTFOLIO_CONFIG.education[0]?.institution,
    'Newus Institute, Dharamshala',
  );
  assert.equal(PORTFOLIO_CONFIG.education[0]?.duration, '18 Months (1.5 Years)');
  assert.equal(PORTFOLIO_CONFIG.education[0]?.learningAreas?.length, 11);

  assert.equal(
    PORTFOLIO_CONFIG.education[1]?.qualification,
    'ITI — Computer Operator and Programming Assistant (COPA)',
  );
  assert.equal(PORTFOLIO_CONFIG.education[1]?.institution, undefined);
  assert.equal(PORTFOLIO_CONFIG.education[1]?.duration, '1 Year');
  assert.equal(PORTFOLIO_CONFIG.education[1]?.learningAreas?.length, 9);

  assert.equal(
    PORTFOLIO_CONFIG.education[2]?.qualification,
    'Senior Secondary Education — Class XII',
  );
  assert.equal(
    PORTFOLIO_CONFIG.education[2]?.educationBoard,
    'Himachal Pradesh Board of School Education (HPBOSE)',
  );
  assert.equal(PORTFOLIO_CONFIG.education[2]?.institution, undefined);

  assert.equal(
    PORTFOLIO_CONFIG.education[3]?.qualification,
    'Secondary Education — Class X',
  );
  assert.equal(
    PORTFOLIO_CONFIG.education[3]?.educationBoard,
    'Himachal Pradesh Board of School Education (HPBOSE)',
  );

  // 2 Professional internships
  assert.equal(PORTFOLIO_CONFIG.experience.length, 2);
  const cyberIntern = PORTFOLIO_CONFIG.experience[0];
  assert.equal(cyberIntern?.role, 'Cybersecurity & Technical Training Intern');
  assert.equal(cyberIntern?.organization, 'Newus Institute, Dharamshala');
  assert.equal(cyberIntern?.durationBadge, '1 Year Internship');
  assert.equal(cyberIntern?.featured, true);
  assert.equal(cyberIntern?.responsibilities.length, 12);
  assert.equal(cyberIntern?.skillsDeveloped.length, 12);
  assert.ok(cyberIntern?.technologies.includes('Computer Assembly'));

  const govIntern = PORTFOLIO_CONFIG.experience[1];
  assert.equal(govIntern?.role, 'Administrative Intern — GIB Branch');
  assert.equal(
    govIntern?.organization,
    'Office of the Deputy Commissioner, Dharamshala',
  );
  assert.equal(govIntern?.department, 'GIB Branch');
  assert.equal(govIntern?.durationBadge, '1 Month Internship');
  assert.equal(govIntern?.industry, 'Government Administration');
  assert.equal(govIntern?.responsibilities.length, 7);
  assert.equal(govIntern?.skillsDeveloped.length, 10);

  // 2 Virtual experience simulations kept separate from internships
  assert.equal(PORTFOLIO_CONFIG.virtualExperience.length, 2);
  assert.deepEqual(
    PORTFOLIO_CONFIG.virtualExperience.map((v) => v.title),
    [
      'Mastercard — Cybersecurity Virtual Experience',
      'AIG — Cybersecurity Virtual Experience',
    ],
  );
  for (const item of PORTFOLIO_CONFIG.virtualExperience) {
    assert.equal(item.platform, 'Forage');
    assert.equal(item.category, 'Virtual Job Simulation');
  }

  // Certificate helper hides actions when unconfigured and reveals valid paths/URLs
  assert.equal(getAvailableCertificateActions(undefined).hasAny, false);
  assert.equal(
    getAvailableCertificateActions({ previewUrl: '  ', pdfUrl: '', verificationUrl: 'not-a-url' }).hasAny,
    false,
  );
  const configured = getAvailableCertificateActions({
    previewUrl: './assets/certs/diploma.png',
    pdfUrl: './assets/certs/diploma.pdf',
    verificationUrl: 'https://verify.example.com/123',
  });
  assert.equal(configured.hasAny, true);
  assert.equal(configured.previewUrl, './assets/certs/diploma.png');
  assert.equal(configured.pdfUrl, './assets/certs/diploma.pdf');
  assert.equal(configured.verificationUrl, 'https://verify.example.com/123');
});
