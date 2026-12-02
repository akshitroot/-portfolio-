export type ProjectCategoryFilter =
  | 'All Projects'
  | 'Cybersecurity'
  | 'Artificial Intelligence'
  | 'Computer Vision'
  | 'Web Applications'
  | 'Networking'
  | 'Cloud & Storage';

export type ProjectVisualId =
  | 'zoya-ai'
  | 'forgecrack'
  | 'wormhole-suite'
  | 'facelog'
  | 'nexus-firewall'
  | 'securenest'
  | 'proxyguard'
  | 'ai-company-os'
  | 'password-suite'
  | 'gesture-vision'
  | 'cyberlab-os'
  | 'sky-whisper-ai'
  | 'github-generic';

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  shortName?: string;
  category: string;
  filterGroups: Exclude<ProjectCategoryFilter, 'All Projects'>[];
  status: string;
  featured?: boolean;
  visualId: ProjectVisualId;
  previewBadge?: string;
  platforms?: string[];
  description: string;
  overview: string;
  purpose: string;
  purposeLabel?: string;
  technicalApproach: string;
  methodologyLabel?: string;
  keyFeatures: string[];
  technologies: string[];
  githubRepoName?: string;
  githubUrl: string;
  liveUrl: string;
  primaryCtaLabel?: string;
  // Optional live metadata hydrated from public GitHub API
  stars?: number;
  forks?: number;
  updatedAt?: string;
  fromGitHubApi?: boolean;
}

export interface ExpertiseSubGroup {
  label: string;
  items: string[];
}

export interface ExpertiseCategory {
  id: string;
  title: string;
  icon:
    | 'shield'
    | 'network'
    | 'terminal'
    | 'code'
    | 'radar'
    | 'cpu'
    | 'microchip'
    | 'radio';
  description?: string;
  skillLevel?: string;
  items: string[];
  subGroup?: ExpertiseSubGroup;
}

export type LearningLabIconId =
  | 'packet-tracer'
  | 'arduino'
  | 'esp'
  | 'rfid'
  | 'wireless-nic'
  | 'hid';

export interface LearningLabItem {
  id: string;
  number: string;
  title: string;
  category: string;
  status: string;
  tool?: string;
  hardware?: string;
  icon: LearningLabIconId;
  description: string;
  overview: string;
  scopeNote: string;
  learningAreas: string[];
  technologies: string[];
  imagePath?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export interface CertificateAttachment {
  label?: string;
  previewUrl?: string;
  pdfUrl?: string;
  verificationUrl?: string;
}

export interface JourneyHighlight {
  id: string;
  duration: string;
  label: string;
  icon: 'shield' | 'terminal' | 'monitor' | 'landmark';
}

export interface EducationEntry {
  id: string;
  qualification: string;
  institution?: string;
  educationBoard?: string;
  location?: string;
  duration?: string;
  dateRange?: string;
  category: string;
  icon: 'shield' | 'monitor' | 'graduation' | 'book';
  description: string;
  learningAreas?: string[];
  technologies?: string[];
  certificate?: CertificateAttachment;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  department?: string;
  location: string;
  duration: string;
  durationBadge: string;
  dateRange?: string;
  employmentType: string;
  industry?: string;
  icon: 'shield' | 'landmark' | 'briefcase';
  featured?: boolean;
  overview: string;
  responsibilities: string[];
  skillsDeveloped: string[];
  technologies: string[];
  certificate?: CertificateAttachment;
}

export interface VirtualExperienceEntry {
  id: string;
  title: string;
  platform: string;
  category: string;
  description: string;
  certificate?: CertificateAttachment;
}

export interface MarqueeSkill {
  id: string;
  label: string;
  icon:
    | 'python'
    | 'linux'
    | 'kali'
    | 'parrot'
    | 'nmap'
    | 'burp'
    | 'wireshark'
    | 'git'
    | 'docker'
    | 'networking'
    | 'cybersecurity'
    | 'ethical'
    | 'packet-tracer'
    | 'arduino'
    | 'esp8266'
    | 'esp32'
    | 'iot'
    | 'rfid'
    | 'embedded';
}

export interface PortfolioConfig {
  brand: {
    monogram: string;
    wordmarkLeft: string;
    wordmarkRight: string;
    tagline: string;
    footerTagline: string;
  };
  profile: {
    fullName: string;
    location: string;
    roles: string[];
    roleLine: string;
    heroBadge: string;
    heroLine1: string;
    heroLine2: string;
    heroDescription: string;
    portraitPath: string;
    resumePath: string;
    resumeDownloadFilename: string;
    biography: string[];
    details: { label: string; value: string }[];
  };
  eclipseAssets: {
    imageUrl: string;
    videoUrl: string;
    imageWidth: number;
    imageHeight: number;
  };
  github: {
    username: string;
    profileUrl: string;
    repositoriesUrl: string;
    apiReposEndpoint: string;
  };
  contact: {
    email: string;
    formspreeEndpoint: string;
    areasOfInterest: string;
    privacyNote: string;
    subjects: string[];
  };
  socials: {
    github: string;
    linkedin: string;
    instagram: string;
  };
  marqueeSkills: MarqueeSkill[];
  expertise: ExpertiseCategory[];
  journeyHighlights: JourneyHighlight[];
  education: EducationEntry[];
  experience: ExperienceEntry[];
  virtualExperience: VirtualExperienceEntry[];
  projects: ProjectItem[];
  learningLabs: LearningLabItem[];
}

export const PORTFOLIO_CONFIG: PortfolioConfig = {
  brand: {
    monogram: 'A',
    wordmarkLeft: 'Akshit',
    wordmarkRight: '',
    tagline: 'Securing the Digital Future.',
    footerTagline: 'Cybersecurity. Intelligence. Innovation.',
  },
  profile: {
    fullName: 'Akshit',
    location: 'Himachal Pradesh, India',
    roles: [
      'Cybersecurity Professional',
      'Ethical Hacking Practitioner',
      'Cybersecurity Educator',
      'Security Tool Developer',
      'AI Application Developer',
      'Technology Enthusiast',
    ],
    roleLine:
      'Cybersecurity Professional | Ethical Hacking Practitioner | Educator',
    heroBadge: 'Cybersecurity • Technology • Innovation',
    heroLine1: "Hi, I'm Akshit.",
    heroLine2: 'Securing the Digital Future.',
    heroDescription:
      "I'm passionate about cybersecurity, ethical hacking, and building intelligent digital solutions. I explore vulnerabilities, develop security-focused tools, and help others understand the evolving world of technology.",
    portraitPath: './assets/akshit-profile.webp',
    resumePath: './assets/aistudio/Grey_Monotone_Resume__1__dc0b730f.png',
    resumeDownloadFilename: 'Akshit_Resume.png',
    biography: [
      'I am Akshit, a cybersecurity and technology practitioner from Himachal Pradesh, India, with a background in computer operations, programming, cybersecurity and technical education.',
      'My educational journey includes an ITI qualification in Computer Operator and Programming Assistant (COPA) and an 18-month Diploma in Cybersecurity.',
      'Through a one-year cybersecurity and technical training internship at Newus Institute, Dharamshala, I developed practical experience in cybersecurity instruction, ethical hacking fundamentals, computer networking, hardware assembly and foundational technical training.',
      'I also gained administrative experience through a one-month internship at the Office of the Deputy Commissioner, Dharamshala, where I supported official correspondence, document verification and administrative activities within the GIB Branch.',
      'My technical interests extend across cybersecurity, artificial intelligence, software development, IoT, embedded systems and hardware security. I am committed to continuous learning, practical innovation and developing secure, meaningful digital solutions.',
    ],
    details: [
      { label: 'Name', value: 'Akshit' },
      { label: 'Location', value: 'Himachal Pradesh, India' },
      { label: 'Email', value: 'akshitroot@gmail.com' },
      {
        label: 'Focus Areas',
        value: 'Cybersecurity, Ethical Hacking, Network Security & AI Systems',
      },
      {
        label: 'Roles',
        value: 'Cybersecurity Educator, Security Tool & AI Application Developer',
      },
      {
        label: 'Interests',
        value: 'Vulnerability Assessment, Networking, IoT, Hardware Security & AI',
      },
    ],
  },
  eclipseAssets: {
    imageUrl:
      'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/b4b7e033-b082-4f09-8ec4-2fabca30c4b4.webp',
    videoUrl:
      'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/48106c12-33c9-4cea-9780-4a080477405e.mp4',
    imageWidth: 1448,
    imageHeight: 1086,
  },
  github: {
    username: 'akshitroot',
    profileUrl: 'https://github.com/akshitroot',
    repositoriesUrl: 'https://github.com/akshitroot?tab=repositories',
    apiReposEndpoint:
      'https://api.github.com/users/akshitroot/repos?type=owner&sort=updated&per_page=100',
  },
  contact: {
    email: 'akshitroot@gmail.com',
    // Replace YOUR_FORM_ID with your real Formspree form ID configured for akshitroot@gmail.com.
    formspreeEndpoint: 'https://formspree.io/f/YOUR_FORM_ID',
    areasOfInterest:
      'Cybersecurity, Security Tool Development, AI Applications, Education and Technical Collaboration',
    privacyNote: 'Your information will only be used to respond to your enquiry.',
    subjects: [
      'Job Opportunity',
      'Freelance Project',
      'Cybersecurity Collaboration',
      'AI Development',
      'Business Enquiry',
      'General Message',
    ],
  },
  socials: {
    github: 'https://github.com/akshitroot',
    linkedin: 'https://www.linkedin.com/in/akshitroot/',
    instagram: '',
  },
  marqueeSkills: [
    { id: 'python', label: 'Python', icon: 'python' },
    { id: 'linux', label: 'Linux', icon: 'linux' },
    { id: 'kali', label: 'Kali Linux', icon: 'kali' },
    { id: 'parrot', label: 'Parrot OS', icon: 'parrot' },
    { id: 'nmap', label: 'Nmap', icon: 'nmap' },
    { id: 'burp', label: 'Burp Suite', icon: 'burp' },
    { id: 'wireshark', label: 'Wireshark', icon: 'wireshark' },
    { id: 'git', label: 'Git', icon: 'git' },
    { id: 'docker', label: 'Docker', icon: 'docker' },
    { id: 'networking', label: 'Networking', icon: 'networking' },
    { id: 'cisco-packet-tracer', label: 'Cisco Packet Tracer', icon: 'packet-tracer' },
    { id: 'arduino', label: 'Arduino', icon: 'arduino' },
    { id: 'esp8266', label: 'ESP8266', icon: 'esp8266' },
    { id: 'esp32', label: 'ESP32', icon: 'esp32' },
    { id: 'iot', label: 'IoT', icon: 'iot' },
    { id: 'rfid', label: 'RFID', icon: 'rfid' },
    { id: 'embedded-systems', label: 'Embedded Systems', icon: 'embedded' },
    { id: 'cybersecurity', label: 'Cybersecurity', icon: 'cybersecurity' },
    { id: 'ethical-hacking', label: 'Ethical Hacking', icon: 'ethical' },
  ],
  expertise: [
    {
      id: 'ethical-hacking',
      title: 'Ethical Hacking',
      icon: 'shield',
      items: [
        'Vulnerability assessment',
        'Penetration testing fundamentals',
        'Web application security',
        'Authorized security testing',
      ],
    },
    {
      id: 'operating-systems',
      title: 'Operating Systems',
      icon: 'terminal',
      items: [
        'Linux',
        'Kali Linux',
        'Parrot OS',
        'Windows',
        'Command-line environments',
      ],
    },
    {
      id: 'programming-development',
      title: 'Programming and Development',
      icon: 'code',
      items: ['Python', 'Bash', 'HTML', 'SQL', 'JavaScript'],
    },
    {
      id: 'security-tools',
      title: 'Security Tools',
      icon: 'radar',
      items: [
        'Nmap',
        'Wireshark',
        'Burp Suite',
        'John the Ripper',
        'SQLMap',
      ],
    },
    {
      id: 'ai-automation',
      title: 'AI and Automation',
      icon: 'cpu',
      items: [
        'AI-powered applications',
        'Workflow automation',
        'Computer vision',
        'Intelligent assistants',
        'Security tool development',
      ],
    },
    {
      id: 'networking-security',
      title: 'Network Fundamentals & Simulation',
      icon: 'network',
      description:
        'Foundational knowledge of computer networks, network topology design and basic network simulation using Cisco Packet Tracer.',
      skillLevel: 'Foundational / Practical Learning',
      items: [
        'Cisco Packet Tracer',
        'LAN and WAN fundamentals',
        'TCP/IP fundamentals',
        'OSI model basics',
        'IPv4 addressing',
        'Basic network configuration',
        'Router and switch fundamentals',
        'Network topology design',
        'Basic network troubleshooting concepts',
      ],
      subGroup: {
        label: 'Network Topologies',
        items: [
          'Star Topology',
          'Ring Topology',
          'Mesh Topology',
          'Bus Topology',
        ],
      },
    },
    {
      id: 'iot-embedded-systems',
      title: 'IoT & Embedded Systems',
      icon: 'microchip',
      description:
        'Foundational knowledge of connected devices, microcontroller programming and embedded hardware, with practical learning using Arduino UNO and ESP-based development boards.',
      skillLevel: 'Foundational / Learning Experience',
      items: [
        'Arduino UNO',
        'Arduino IDE',
        'ESP8266MOD',
        'ESP32 fundamentals',
        'Microcontroller programming basics',
        'Firmware uploading',
        'Digital input and output fundamentals',
        'IoT communication concepts',
        'Basic hardware prototyping',
      ],
    },
    {
      id: 'hardware-security-wireless',
      title: 'Hardware Security & Wireless Technology',
      icon: 'radio',
      description:
        'Exploring the fundamentals of hardware security, wireless networking interfaces, RFID technology and programmable Human Interface Devices through authorized educational experimentation.',
      skillLevel: 'Foundational / Research and Learning',
      items: [
        'RFID technology fundamentals',
        'RFID readers and tags',
        'Wireless NIC fundamentals',
        'USB Wi-Fi adapters',
        'Wireless communication basics',
        'HID device programming fundamentals',
        'USB-based automation concepts',
        'Hardware security awareness',
      ],
      subGroup: {
        label: 'Hardware & Tools',
        items: [
          'RFID reader modules',
          'Arduino UNO',
          'ESP8266MOD',
          'ESP32',
          'TP-Link Archer T2U Plus wireless adapter',
          'Programmable HID devices',
        ],
      },
    },
  ],
  journeyHighlights: [
    {
      id: 'highlight-diploma',
      duration: '18 Months',
      label: 'Cybersecurity Diploma',
      icon: 'shield',
    },
    {
      id: 'highlight-cyber-internship',
      duration: '1 Year',
      label: 'Cybersecurity Internship',
      icon: 'terminal',
    },
    {
      id: 'highlight-iti-copa',
      duration: '1 Year',
      label: 'ITI — COPA',
      icon: 'monitor',
    },
    {
      id: 'highlight-gov-internship',
      duration: '1 Month',
      label: 'Government Office Internship',
      icon: 'landmark',
    },
  ],
  education: [
    {
      id: 'edu-cybersecurity-diploma',
      qualification: 'Diploma in Cybersecurity',
      institution: 'Newus Institute, Dharamshala',
      location: 'Himachal Pradesh, India',
      duration: '18 Months (1.5 Years)',
      category: 'Specialized Technical Training',
      icon: 'shield',
      description:
        'An intensive technical training program focused on developing foundational and practical knowledge of cybersecurity, ethical hacking, computer networking, operating systems and information security. The program provided exposure to security tools, vulnerability assessment concepts and practical cybersecurity learning environments.',
      learningAreas: [
        'Cybersecurity fundamentals',
        'Ethical hacking concepts',
        'Computer networking',
        'Network security',
        'Linux operating systems',
        'Windows operating systems',
        'Vulnerability assessment fundamentals',
        'Web application security concepts',
        'Wireless security fundamentals',
        'Security tools and practical laboratories',
        'Information security principles',
      ],
      technologies: [
        'Cybersecurity',
        'Ethical Hacking',
        'Networking',
        'Linux',
        'Information Security',
      ],
    },
    {
      id: 'edu-iti-copa',
      qualification: 'ITI — Computer Operator and Programming Assistant (COPA)',
      duration: '1 Year',
      category: 'Vocational & Technical Education',
      icon: 'monitor',
      description:
        'A one-year vocational technical training program focused on computer operations, programming fundamentals, digital productivity, operating systems and essential information technology skills. The program established a foundation for further specialization in cybersecurity and software development.',
      learningAreas: [
        'Computer fundamentals',
        'Computer operations',
        'Programming fundamentals',
        'Operating system basics',
        'File and data management',
        'Office productivity applications',
        'Basic internet technologies',
        'Digital documentation',
        'Information technology fundamentals',
      ],
      technologies: [
        'COPA',
        'Computer Operations',
        'Programming',
        'Information Technology',
        'Operating Systems',
      ],
    },
    {
      id: 'edu-class-12',
      qualification: 'Senior Secondary Education — Class XII',
      educationBoard: 'Himachal Pradesh Board of School Education (HPBOSE)',
      category: 'School Education',
      icon: 'graduation',
      description:
        'Senior secondary education under the Himachal Pradesh Board of School Education, providing an academic foundation for further vocational education and technical specialization.',
    },
    {
      id: 'edu-class-10',
      qualification: 'Secondary Education — Class X',
      educationBoard: 'Himachal Pradesh Board of School Education (HPBOSE)',
      category: 'School Education',
      icon: 'book',
      description:
        'Secondary education under the Himachal Pradesh Board of School Education, establishing the foundational academic knowledge and learning skills necessary for higher education and professional development.',
    },
  ],
  experience: [
    {
      id: 'exp-newus-cybersecurity-intern',
      role: 'Cybersecurity & Technical Training Intern',
      organization: 'Newus Institute, Dharamshala',
      location: 'Dharamshala, Himachal Pradesh, India',
      duration: '1 Year',
      durationBadge: '1 Year Internship',
      employmentType: 'Internship',
      icon: 'shield',
      featured: true,
      overview:
        'Completed a one-year cybersecurity and technical training internship focused on practical cybersecurity education, computer networking, ethical hacking fundamentals and computer hardware. The internship involved supporting technical learning, delivering foundational cybersecurity instruction and guiding students through essential computer and networking concepts.',
      responsibilities: [
        'Delivered foundational training in cybersecurity and ethical hacking concepts.',
        'Explained information security principles and common cybersecurity threats.',
        'Guided students through computer networking fundamentals, including network architectures and communication concepts.',
        'Assisted students with practical cybersecurity learning activities in controlled and authorized environments.',
        'Explained Linux and Windows operating system fundamentals.',
        'Introduced students to cybersecurity tools and their educational applications.',
        'Provided instruction in basic computer operations and hardware components.',
        'Guided students in computer hardware identification and desktop computer assembly.',
        'Explained hardware installation and basic troubleshooting concepts.',
        'Introduced Human Interface Device (HID) fundamentals and programmable hardware concepts.',
        'Supported practical demonstrations and hands-on technical learning.',
        'Simplified complex technical topics to make them accessible to beginner-level students.',
      ],
      skillsDeveloped: [
        'Technical instruction',
        'Cybersecurity education',
        'Ethical hacking fundamentals',
        'Network security fundamentals',
        'Computer networking',
        'Computer hardware assembly',
        'Computer troubleshooting',
        'HID fundamentals',
        'Technical communication',
        'Student guidance',
        'Presentation skills',
        'Practical problem-solving',
      ],
      technologies: [
        'Cybersecurity',
        'Ethical Hacking',
        'Networking',
        'Linux',
        'Computer Hardware',
        'HID',
        'Technical Training',
        'Computer Assembly',
      ],
    },
    {
      id: 'exp-dc-office-gib-intern',
      role: 'Administrative Intern — GIB Branch',
      organization: 'Office of the Deputy Commissioner, Dharamshala',
      department: 'GIB Branch',
      location: 'Dharamshala, Kangra, Himachal Pradesh, India',
      duration: '1 Month',
      durationBadge: '1 Month Internship',
      employmentType: 'Internship',
      industry: 'Government Administration',
      icon: 'landmark',
      overview:
        'Completed a one-month administrative internship at the Office of the Deputy Commissioner, Dharamshala, within the GIB Branch. The internship provided practical exposure to government administrative procedures, official correspondence, document handling and verification-related responsibilities in a professional public-sector environment.',
      responsibilities: [
        'Assisted in drafting formal letters and official correspondence addressed to various organizations.',
        'Supported the preparation of administrative communications and documentation.',
        "Assisted in reviewing and verifying individuals' submitted information and relevant details.",
        'Supported document checking for completeness and accuracy.',
        'Assisted with routine administrative workflows within the GIB Branch.',
        'Maintained professionalism and confidentiality while handling official information.',
        'Developed familiarity with formal government office procedures and professional communication.',
      ],
      skillsDeveloped: [
        'Official correspondence',
        'Professional letter drafting',
        'Document verification',
        'Administrative operations',
        'Attention to detail',
        'Information handling',
        'Written communication',
        'Organizational skills',
        'Professional ethics',
        'Confidentiality awareness',
      ],
      technologies: [
        'Government Administration',
        'Documentation',
        'Official Correspondence',
        'Data Verification',
        'Professional Communication',
      ],
    },
  ],
  virtualExperience: [
    {
      id: 'virtual-mastercard-forage',
      title: 'Mastercard — Cybersecurity Virtual Experience',
      platform: 'Forage',
      category: 'Virtual Job Simulation',
      description:
        'Completed cybersecurity-focused virtual experience activities covering phishing awareness, security analysis and cybersecurity reporting.',
    },
    {
      id: 'virtual-aig-forage',
      title: 'AIG — Cybersecurity Virtual Experience',
      platform: 'Forage',
      category: 'Virtual Job Simulation',
      description:
        'Completed practical cybersecurity simulation activities involving vulnerability advisories, security analysis and password recovery exercises in controlled learning environments.',
    },
  ],
  projects: [
    {
      id: 'zoya-ai-assistant',
      number: '01',
      name: 'Zoya AI Assistant',
      category: 'Artificial Intelligence',
      filterGroups: ['Artificial Intelligence', 'Web Applications'],
      status: 'Live Website',
      featured: true,
      visualId: 'zoya-ai',
      previewBadge: 'Live Web Interface · Conceptual Preview',
      description:
        'Zoya is an AI-powered digital assistant designed to provide an intuitive conversational experience and explore intelligent human-computer interaction through a modern web interface.',
      overview:
        'Zoya AI Assistant brings intelligent digital assistance to the browser through a clean, responsive conversational workspace focused on clarity, usability and smooth interaction.',
      purpose:
        'Explore how a focused, distraction-free web interface can make everyday AI-powered conversational assistance approachable and immediate for users.',
      technicalApproach:
        'Deployed as a modern web application on Vercel with a streamlined conversational layout designed for responsive desktop and mobile interaction.',
      keyFeatures: [
        'AI-powered conversational interaction',
        'Digital assistance workflows',
        'Modern responsive web user interface',
        'Intelligent user experience',
      ],
      technologies: ['Artificial Intelligence', 'Web Application', 'Vercel'],
      githubUrl: '',
      liveUrl: 'https://zoya-assistant-iota-opal.vercel.app/',
      primaryCtaLabel: 'Launch Zoya AI',
    },
    {
      id: 'forgecrack',
      number: '02',
      name: 'ForgeCrack',
      category: 'Cybersecurity',
      filterGroups: ['Cybersecurity'],
      status: 'Working Prototype',
      featured: true,
      visualId: 'forgecrack',
      previewBadge: 'CLI Preview · Mockup',
      description:
        'ForgeCrack is an offline password auditing toolkit designed for authorized security testing, hash verification and password security evaluation in controlled environments.',
      overview:
        'ForgeCrack is a modular Python command-line utility built for defensive password hygiene research and authorized lab auditing. It pairs structured hash verification with deterministic dictionary testing and clear terminal reporting.',
      purpose:
        'Provide a transparent, modular auditing utility for learners and security practitioners to test hash verification pipelines, evaluate password strength, and benchmark dictionary candidates reproducibly.',
      technicalApproach:
        'Engineered around a decoupled Python architecture with SHA-256 and MD5 digest verifiers, streaming dictionary readers, Rich CLI terminal output, and an automated Pytest test suite.',
      keyFeatures: [
        'SHA-256 and MD5 hash verification',
        'Dictionary-based password auditing',
        'Modular Python architecture',
        'Command-line interface with Rich CLI',
        'Automated testing with Pytest',
        'Performance benchmarking',
      ],
      technologies: ['Python', 'Rich CLI', 'Pytest', 'SHA-256', 'MD5', 'Git'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'wormhole-suite',
      number: '03',
      name: 'Wormhole Suite',
      category: 'Python Toolkit',
      filterGroups: ['Cybersecurity', 'Networking'],
      status: 'Public Repository',
      visualId: 'wormhole-suite',
      previewBadge: 'CLI Architecture · Mockup',
      description:
        'Wormhole Suite is a Python-based collection of utilities organized into a single toolkit, designed to consolidate related technical workflows within one project.',
      overview:
        'Hosted publicly on GitHub as wormhole-suite, this Python CLI project groups multiple network and web stress-testing simulation utilities under a single interactive command-line entry point (wormhole.py) for authorized lab study.',
      purpose:
        'Consolidate multi-threaded HTTP request load testing and Scapy packet experimentation modules into one structured Python script for controlled testing environments.',
      technicalApproach:
        'Written in Python using threaded request execution via Requests alongside BeautifulSoup and Scapy modules, reporting response-code summaries and elapsed timing metrics in the console.',
      keyFeatures: [
        'Multi-tool Python architecture via wormhole.py',
        'Threaded HTTP request simulation and status summary reporting',
        'Scapy-based network packet experimentation module',
        'Centralized menu-driven technical workflows',
      ],
      technologies: ['Python', 'Requests', 'Scapy', 'BeautifulSoup', 'Git'],
      githubRepoName: 'wormhole-suite',
      githubUrl: 'https://github.com/akshitroot/wormhole-suite',
      liveUrl: '',
    },
    {
      id: 'facelog',
      number: '04',
      name: 'FACELOG — Smart Face Recognition Attendance Management System',
      shortName: 'FACELOG',
      category: 'Computer Vision / Workforce Management',
      filterGroups: ['Computer Vision', 'Web Applications'],
      status: 'Public Repository',
      visualId: 'facelog',
      previewBadge: 'Dashboard Concept · Synthetic Mockup',
      description:
        'FACELOG is a smart face recognition attendance management system designed to automate employee attendance, simplify workforce record management and generate real-time attendance reports.',
      overview:
        'FACELOG pairs browser-based camera capture and facial vector matching with an attendance administration dashboard for workforce monitoring, live reporting and exportable audit records.',
      purpose:
        'Simplify employee attendance logging and administrative reporting while respecting biometric consent and keeping workforce records organized in one dashboard.',
      technicalApproach:
        'Verified repository stack built with React, TypeScript, Tailwind CSS, and Express, incorporating browser MediaDevices camera workflows and PDF/spreadsheet export via jsPDF and XLSX.',
      keyFeatures: [
        'Face recognition-based attendance workflows',
        'Automated employee attendance management',
        'Workforce record management and live tracking',
        'Real-time attendance monitoring and reporting',
        'PDF and spreadsheet report export support',
      ],
      technologies: [
        'React',
        'TypeScript',
        'Tailwind CSS',
        'Express',
        'jsPDF',
        'XLSX',
      ],
      githubRepoName: 'FACELOG-',
      githubUrl: 'https://github.com/akshitroot/FACELOG-',
      liveUrl: 'https://face-log-zeta.vercel.app',
    },
    {
      id: 'nexus-firewall',
      number: '05',
      name: 'NEXUS Firewall',
      category: 'Network Security',
      filterGroups: ['Cybersecurity', 'Networking'],
      status: 'In Development',
      visualId: 'nexus-firewall',
      previewBadge: 'Desktop Dashboard · UI Mockup',
      platforms: ['Windows', 'macOS', 'Linux'],
      description:
        'NEXUS Firewall is a cross-platform desktop firewall project designed to manage network traffic through native operating system integration and customizable allow/block rules.',
      overview:
        'NEXUS Firewall explores a unified desktop interface for configuring customizable allow and block traffic policies alongside system network visibility across Windows, macOS, and Linux targets.',
      purpose:
        'Investigate how a clean, approachable cross-platform desktop interface can bridge native operating-system firewall controls with transparent network activity management.',
      technicalApproach:
        'Built as a Tauri desktop application paired with a React, TypeScript, and Tailwind CSS dashboard designed around native OS integration layers.',
      keyFeatures: [
        'Network traffic management interface',
        'Customizable allow and block firewall rules',
        'Native operating system integration architecture',
        'Cross-platform desktop design for Windows, macOS and Linux',
      ],
      technologies: ['Tauri', 'React', 'TypeScript', 'Tailwind CSS'],
      githubRepoName: 'NEXUS-FIREWALL-',
      githubUrl: 'https://github.com/akshitroot/NEXUS-FIREWALL-',
      liveUrl: '',
    },
    {
      id: 'securenest',
      number: '06',
      name: 'SecureNest',
      category: 'Cloud Storage / Web Applications',
      filterGroups: ['Cloud & Storage', 'Web Applications'],
      status: 'Public Repository',
      visualId: 'securenest',
      previewBadge: 'Storage Workspace · UI Mockup',
      description:
        'SecureNest is a private cloud storage project focused on secure authentication, personal file management and an accessible digital storage experience.',
      overview:
        'SecureNest delivers a private personal cloud storage workspace designed around authenticated access, structured folder organization, file uploads and clean everyday storage management.',
      purpose:
        'Provide a self-hosted style personal digital storage experience that prioritizes simplicity, structured file organization, and authenticated access.',
      technicalApproach:
        'Verified repository built with React, TypeScript, Tailwind CSS, Express, and Multer for file upload handling and storage workspace management.',
      keyFeatures: [
        'Authenticated personal workspace access',
        'Private cloud storage architecture',
        'Folder and file management workflows',
        'Accessible dark-mode storage interface',
      ],
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'Multer'],
      githubRepoName: 'SecureNest',
      githubUrl: 'https://github.com/akshitroot/SecureNest',
      liveUrl: 'https://secure-nest-beta.vercel.app',
    },
    {
      id: 'proxyguard',
      number: '07',
      name: 'ProxyGuard',
      category: 'Network Security',
      filterGroups: ['Cybersecurity', 'Networking'],
      status: 'Concept / Development',
      visualId: 'proxyguard',
      previewBadge: 'Architecture Diagram · Concept Mockup',
      description:
        'A security-focused proxy server project exploring network traffic management, privacy controls and intelligent monitoring.',
      overview:
        'ProxyGuard investigates how intermediary proxy layers can enforce granular privacy policies, inspect connection metadata, and surface anomalous outbound requests across local lab networks.',
      purpose:
        'Explore transparent visibility into outbound client traffic and lightweight policy filtering tailored for small labs and privacy-oriented workflows.',
      technicalApproach:
        'Designing a request-forwarding architecture with rule-based destination controls, structured connection logging, and modular inspection hooks.',
      keyFeatures: [
        'Proxy server architecture exploration',
        'Network traffic management and forwarding',
        'Privacy-oriented header and destination controls',
        'Intelligent monitoring and audit logging concepts',
      ],
      technologies: ['Networking', 'Proxy Architecture', 'Cybersecurity'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'ai-company-os',
      number: '08',
      name: 'AI Company OS',
      category: 'Artificial Intelligence',
      filterGroups: ['Artificial Intelligence'],
      status: 'Concept',
      visualId: 'ai-company-os',
      previewBadge: 'Workspace Concept · Mockup',
      description:
        'A multi-agent artificial intelligence workspace concept designed to explore business automation, specialized AI roles, intelligent task coordination and digital workflows.',
      overview:
        'AI Company OS explores a structured operating model where specialized autonomous agents coordinate tasks, share memory contexts, and route decisions through transparent human-in-the-loop checkpoints.',
      purpose:
        'Investigate how specialized multi-agent systems can coordinate persistent state, semantic memory, and multi-step operational workflows reliably.',
      technicalApproach:
        'Conceptualized around an event-driven workspace backed by Redis for task queuing and state coordination, paired with Qdrant vector storage for long-term context retrieval.',
      keyFeatures: [
        'Specialized multi-agent role architecture',
        'Coordinated task delegation and state queues',
        'Semantic memory concepts with Qdrant',
        'Business automation and digital workflow orchestration',
      ],
      technologies: [
        'AI Agents',
        'Redis',
        'Qdrant',
        'Automation',
        'Multi-Agent Systems',
      ],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'password-security-suite',
      number: '09',
      name: 'Password Security Suite',
      category: 'Cybersecurity / Web Applications',
      filterGroups: ['Cybersecurity', 'Web Applications'],
      status: 'Prototype / Development',
      visualId: 'password-suite',
      previewBadge: 'Interface Concept · Mockup',
      description:
        'A web-based cybersecurity project exploring password strength evaluation, suspicious URL detection and accessible digital security recommendations.',
      overview:
        'Password Security Suite brings practical credential hygiene and link-risk awareness into a clean browser experience designed for everyday users and cybersecurity learners.',
      purpose:
        'Help everyday users evaluate password strength and identify suspicious URL patterns before interacting with deceptive links.',
      technicalApproach:
        'Built with client-side web heuristics for entropy estimation, structural weakness detection, actionable hardening advice, and URL inspection concepts.',
      keyFeatures: [
        'Password strength analysis and feedback',
        'Suspicious URL analysis concept',
        'Actionable digital security recommendations',
        'User-friendly responsive security interface',
      ],
      technologies: ['Web Development', 'JavaScript', 'Cybersecurity'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'gesture-vision',
      number: '10',
      name: 'Gesture Vision',
      category: 'Computer Vision',
      filterGroups: ['Computer Vision', 'Artificial Intelligence'],
      status: 'Experimental Prototype',
      visualId: 'gesture-vision',
      previewBadge: 'Landmark Tracking · Concept Mockup',
      description:
        'An experimental computer vision application exploring real-time hand tracking, gesture recognition and interactive human-computer experiences.',
      overview:
        'Gesture Vision translates live camera hand landmarks into responsive, touchless system interactions, examining low-latency spatial geometry and gesture classification.',
      purpose:
        'Explore touchless human-computer interaction by mapping real-time 21-point hand landmark geometry into reliable desktop gestures.',
      technicalApproach:
        'Combines Python with OpenCV frame capture pipelines and MediaPipe hand landmark tracking to compute finger-state vectors and gesture triggers.',
      keyFeatures: [
        'Real-time 21-point hand landmark tracking',
        'Custom finger-pose gesture recognition',
        'Low-latency camera frame processing',
        'Interactive human-computer experiments',
      ],
      technologies: ['Python', 'OpenCV', 'MediaPipe', 'Computer Vision'],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'cyberlab-os',
      number: '11',
      name: 'CyberLab OS',
      category: 'Cybersecurity Education',
      filterGroups: ['Cybersecurity', 'Web Applications'],
      status: 'Concept',
      visualId: 'cyberlab-os',
      previewBadge: 'Learning Dashboard · Concept Mockup',
      description:
        'A browser-based cybersecurity learning platform concept designed around interactive virtual laboratories, operating system environments and practical technical education.',
      overview:
        'CyberLab OS envisions an approachable browser workspace where students can practice Linux fundamentals, networking concepts, and defensive exercises without fragile local VM configuration.',
      purpose:
        'Lower setup barriers for cybersecurity students through structured, interactive virtual labs and guided practical modules.',
      technicalApproach:
        'Designed around modular virtual environment dashboards, guided lab scenarios, command-line walkthroughs, and practical security training tracks.',
      keyFeatures: [
        'Interactive cybersecurity laboratories',
        'Virtual operating system environments',
        'Practical security learning modules',
        'Educational progress dashboards',
      ],
      technologies: [
        'Cybersecurity Education',
        'Virtual Labs',
        'Linux Environments',
        'Interactive Training',
      ],
      githubUrl: '',
      liveUrl: '',
    },
    {
      id: 'sky-whisper-ai',
      number: '12',
      name: 'Sky Whisper AI',
      category: 'Weather Application / Web Development',
      filterGroups: ['Web Applications'],
      status: 'Live Project',
      visualId: 'sky-whisper-ai',
      previewBadge: 'Live Web App · Conceptual Preview',
      description:
        'Sky Whisper AI is a modern weather-checking web application designed to deliver an intuitive and accessible weather information experience. Developed using vibe coding and AI-assisted development through Lovable AI, the project explores the combination of modern web technologies, user-centric design and rapid application development.',
      overview:
        'Sky Whisper AI is a modern weather-checking web application built by Akshit using vibe coding and AI-assisted development through Lovable AI. Available as a publicly accessible live website, it delivers city weather search, live conditions, hourly and 7-day forecasts, air quality insights, live maps, smart alerts and plain-language AI weather assistance in an accessible, user-friendly interface.',
      purposeLabel: 'Project Objective',
      purpose:
        'To explore how AI-assisted development and vibe coding can accelerate the creation of accessible, user-friendly weather applications while maintaining a modern digital experience.',
      methodologyLabel: 'Development Methodology',
      technicalApproach:
        'Developed using vibe coding through Lovable AI, combining natural-language instructions, iterative development and interface refinement.',
      keyFeatures: [
        'Modern weather-checking web application',
        'City search with live conditions, hourly & 7-day forecasts',
        'Plain-language AI weather assistant & smart alerts',
        'Live weather maps, air quality & favorite locations',
        'Intuitive and user-friendly interface',
        'Built with vibe coding & AI-assisted development via Lovable AI',
      ],
      technologies: [
        'Lovable AI',
        'Vibe Coding',
        'AI-Assisted Development',
        'Web Application',
        'Weather Application',
        'UI/UX',
      ],
      githubUrl: '',
      liveUrl: 'https://clearskies-ai.lovable.app/',
      primaryCtaLabel: 'Launch Sky Whisper AI',
    },
  ],
  learningLabs: [
    {
      id: 'cisco-packet-tracer',
      number: 'LAB 01',
      title: 'Network Topology Design & Simulation',
      category: 'Computer Networking',
      tool: 'Cisco Packet Tracer',
      status: 'Foundational Practical Experience',
      icon: 'packet-tracer',
      description:
        'Practised basic network topology design and network simulation using Cisco Packet Tracer to understand how computers, switches and routers communicate within different network structures.',
      overview:
        'Foundational hands-on learning focused on designing and exploring Star, Ring, Mesh and Bus network structures using Cisco Packet Tracer to build practical intuition around IPv4 addressing, switching, routing and host-to-host connectivity.',
      scopeNote:
        'Foundational practical learning exercise. The accompanying visual is a recreated illustration of network topology concepts studied during training rather than an original saved simulation capture.',
      learningAreas: [
        'Star topology',
        'Ring topology',
        'Mesh topology',
        'Bus topology',
        'Basic IP addressing',
        'Router and switch fundamentals',
        'Network connectivity concepts',
      ],
      technologies: [
        'Cisco Packet Tracer',
        'Networking',
        'TCP/IP',
        'IPv4',
        'Network Topologies',
      ],
      imagePath:
        './assets/aistudio/409552fa-d8ec-4258-9931-fefba5ab6b8e_a26ccf18.png',
      imageAlt:
        'Recreated Cisco Packet Tracer-inspired network topology illustration depicting Star, Ring, Mesh and Bus topologies',
      imageCaption:
        'Recreated illustration of network topology concepts practised during foundational networking training.',
    },
    {
      id: 'arduino-uno',
      number: 'LAB 02',
      title: 'Arduino UNO & Microcontroller Programming',
      category: 'Embedded Systems',
      status: 'Foundational Knowledge',
      icon: 'arduino',
      description:
        'Practical learning in Arduino UNO programming, using the Arduino IDE to understand basic microcontroller operations, compile sketches and upload firmware to development boards.',
      overview:
        'Introductory embedded systems exploration using the Arduino UNO board and Arduino IDE to practice writing basic sketches, compiling firmware, uploading code over USB and working with digital input/output concepts.',
      scopeNote:
        'Foundational learning experience focused on microcontroller programming fundamentals and hardware prototyping basics rather than a finished commercial automation product.',
      learningAreas: [
        'Arduino IDE',
        'Arduino UNO architecture basics',
        'Basic sketch programming',
        'Compiling and uploading code',
        'Digital input and output concepts',
        'Hardware prototyping fundamentals',
      ],
      technologies: [
        'Arduino UNO',
        'Arduino IDE',
        'Microcontrollers',
        'Embedded Programming',
      ],
    },
    {
      id: 'esp-iot-development',
      number: 'LAB 03',
      title: 'ESP-Based IoT Development',
      category: 'Internet of Things',
      status: 'Foundational Knowledge',
      icon: 'esp',
      description:
        'Exploring IoT development through ESP8266MOD and ESP32 fundamentals, focusing on microcontroller programming and basic wireless communication concepts.',
      overview:
        'Foundational study of two distinct Wi-Fi-capable microcontroller families — ESP8266 (via ESP8266MOD modules) and ESP32 — examining firmware development basics, wireless networking concepts and connected device architecture.',
      scopeNote:
        'ESP8266 (ESP8266MOD) and ESP32 are studied independently as separate microcontroller families during foundational IoT exploration, not as a completed production sensor platform.',
      learningAreas: [
        'ESP8266MOD fundamentals',
        'ESP32 fundamentals',
        'IoT device programming',
        'Wi-Fi communication concepts',
        'Firmware development basics',
        'Connected device architecture',
      ],
      technologies: [
        'ESP8266MOD',
        'ESP32',
        'IoT',
        'Wi-Fi',
        'Embedded Systems',
      ],
    },
    {
      id: 'rfid-technology',
      number: 'LAB 04',
      title: 'RFID Technology & Access Control Fundamentals',
      category: 'Hardware Technology',
      status: 'Foundational Knowledge',
      icon: 'rfid',
      description:
        'Understanding the basics of Radio Frequency Identification technology, RFID readers, tags and their potential applications in identification and access control systems.',
      overview:
        'Introductory exploration of Radio Frequency Identification components, examining how RFID readers communicate with passive cards and tags and how identification principles relate to physical access control and hardware security awareness.',
      scopeNote:
        'Foundational hardware technology exploration focused on understanding RFID components, identification principles and security awareness.',
      learningAreas: [
        'RFID technology',
        'RFID readers',
        'RFID cards and tags',
        'Identification concepts',
        'Access control fundamentals',
        'Hardware security awareness',
      ],
      technologies: ['RFID', 'Access Control', 'Hardware Security', 'IoT'],
    },
    {
      id: 'wireless-nic',
      number: 'LAB 05',
      title: 'Wireless Networking & Wi-Fi Adapters',
      category: 'Networking and Wireless Security',
      hardware: 'TP-Link Archer T2U Plus USB Wi-Fi adapter',
      status: 'Foundational Practical Knowledge',
      icon: 'wireless-nic',
      description:
        'Foundational practical experience with wireless network interface devices and Linux-based networking environments, exploring Wi-Fi connectivity and wireless security concepts.',
      overview:
        'Hands-on foundational study of external USB wireless network interface cards in Linux environments, using the TP-Link Archer T2U Plus USB Wi-Fi adapter to understand wireless interfaces, connectivity behavior and defensive wireless security awareness.',
      scopeNote:
        'Foundational practical knowledge focused on Linux wireless interfaces, Wi-Fi connectivity fundamentals and responsible wireless security awareness within authorized environments.',
      learningAreas: [
        'Wireless network interface cards',
        'USB Wi-Fi adapters',
        'Wireless network fundamentals',
        'Linux network interfaces',
        'Wireless security awareness',
        'Network connectivity concepts',
      ],
      technologies: [
        'Wi-Fi',
        'NIC',
        'Linux',
        'Wireless Networking',
        'Network Security',
      ],
    },
    {
      id: 'hid-device-programming',
      number: 'LAB 06',
      title: 'HID Device Programming & Hardware Security',
      category: 'Hardware Security',
      status: 'Foundational Learning and Experimentation',
      icon: 'hid',
      description:
        'Exploring programmable Human Interface Devices and basic hardware automation concepts to understand how external input devices interact with computer systems within controlled and authorized environments.',
      overview:
        'Educational exploration of USB Human Interface Device protocols and programmable hardware automation concepts to build awareness of how operating systems trust and process external input devices in controlled, authorized study environments.',
      scopeNote:
        'Strictly educational research and hardware security awareness conducted in controlled, authorized learning environments to understand USB input device behavior and defensive considerations.',
      learningAreas: [
        'Human Interface Device fundamentals',
        'Programmable hardware concepts',
        'USB communication basics',
        'Input device automation',
        'Hardware security awareness',
        'Authorized educational experimentation',
      ],
      technologies: [
        'HID',
        'USB',
        'Hardware Security',
        'Automation',
        'Embedded Programming',
      ],
    },
  ],
};
