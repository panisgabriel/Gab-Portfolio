/**
 * ============================================================================
 * PORTFOLIO CONTENT CONFIGURATION (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Edit this file to update all text, education history, skills, projects,
 * social links, and contact information across the entire portfolio.
 *
 * Fields marked with `TODO` are placeholders ready for your real details.
 */

export type AccentTone = 'mint' | 'pink' | 'yellow' | 'coral';

export interface ProfileData {
  /** Full display name shown in the hero and ID badge */
  fullName: string;
  /** Short blocky wordmark used in the floating nav */
  brandMark: string;
  /** Hero italic subline under the main name */
  heroSubline: string;
  /** Short role string used on the Student ID badge and metadata */
  role: string;
  /** School / University display name */
  institution: string;
  /** Short location or campus label (TODO: update if desired) */
  location: string;
  /** Availability or status pill text */
  statusBadge: string;
  /** Student ID number or code shown on the badge (TODO: optional) */
  badgeCode: string;
}

export interface InfoCardItem {
  id: string;
  /** Small uppercase mono label (e.g., CURRENT INSTITUTION) */
  label: string;
  /** Main card value */
  value: string;
  /** Icon key mapped in AboutSection */
  icon: 'graduation' | 'target' | 'cpu' | 'sparkles';
  /** Accent color for the icon badge & hover border */
  accent: AccentTone;
}

export interface EducationItem {
  id: string;
  /** Academic level (e.g., College, Senior High School) */
  level: string;
  /** Institution name */
  institution: string;
  /** Program, degree, or strand */
  program: string;
  /** Date range (e.g., 2023 – Present) */
  period: string;
  /** Short description or honors */
  details: string;
  /** Geometric stop marker shape on the timeline */
  shape: 'circle' | 'square' | 'triangle' | 'squiggle';
  accent: AccentTone;
  /** Marks entries awaiting real info */
  isTodo?: boolean;
}

export interface SkillGroup {
  id: string;
  category: string;
  accent: AccentTone;
  /** List of skill sticker chips in this group */
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  /** Short summary shown on the card */
  description: string;
  /** Technology stack tags */
  tags: string[];
  /** Visual accent for the halftone preview header */
  accent: AccentTone;
  /** Geometric motif displayed in the preview area */
  motif: 'grid' | 'waves' | 'network';
  /** Optional live preview URL (TODO: add real URL) */
  liveUrl?: string;
  /** Optional source repository URL (TODO: add real URL) */
  repoUrl?: string;
  /** Shows a clear PLACEHOLDER badge until replaced with a real project */
  isPlaceholder: boolean;
}

export interface SocialLink {
  id: string;
  label: string;
  /** Handle or short display text */
  handle: string;
  /** Full URL (TODO: replace with real profile links) */
  url: string;
  icon: 'github' | 'linkedin' | 'facebook' | 'mail';
  accent: AccentTone;
  isTodo?: boolean;
}

export interface ContactInfo {
  headline: string;
  subline: string;
  /** Primary email address for mailto links and copy button (TODO: update) */
  email: string;
  /** Optional note shown beside the form */
  availabilityNote: string;
}

export interface PortfolioContent {
  profile: ProfileData;
  introParagraphs: string[];
  marqueeItems: string[];
  infoCards: InfoCardItem[];
  education: EducationItem[];
  skills: SkillGroup[];
  projects: ProjectItem[];
  socials: SocialLink[];
  contact: ContactInfo;
}

export const portfolioContent: PortfolioContent = {
  // 1. PROFILE & HERO DETAILS
  profile: {
    fullName: 'Gabriel S. Panis',
    brandMark: 'G.PANIS',
    heroSubline: 'Information Technology student, aspiring web developer',
    role: 'Information Technology student, Northern Bukidnon State University',
    institution: 'Northern Bukidnon State University',
    location: 'Manolo Fortich, Bukidnon', // TODO: Confirm or update your preferred city/province
    statusBadge: 'Open to internships & collaborations',
    badgeCode: 'BSIT • NBSU',
  },

  // 2. INTRO PARAGRAPHS (Exact wording preserved)
  introParagraphs: [
    'Hello! I am Gabriel S Panis, an Information Technology student at Northern Bukidnon State University. I am passionate about technology, programming, and developing innovative digital solutions.',
    'As an IT student, I am continuously learning and improving my knowledge in web development, software development, database management, and other areas of Information Technology. I enjoy exploring new technologies, solving problems, and creating projects that help improve everyday tasks and activities.',
    'I consider myself a hardworking, responsible, and motivated individual who is always willing to learn new things and face challenges. My goal is to become a skilled IT professional and use my knowledge and creativity to develop useful and meaningful technological solutions.',
  ],

  // 3. MARQUEE STRIP ITEMS
  marqueeItems: [
    'CREATIVE',
    'LEARNER',
    'PROBLEM SOLVER',
    'WEB DEV',
    'IT STUDENT',
    'NETWORKING',
    'BUILDER',
  ],

  // 4. ABOUT INFO CARDS (Dark UI card style)
  infoCards: [
    {
      id: 'institution',
      label: 'CURRENT INSTITUTION',
      value: 'Northern Bukidnon State University (NBSU)',
      icon: 'graduation',
      accent: 'mint',
    },
    {
      id: 'goal',
      label: 'CAREER GOAL',
      value: 'Aspiring Web Developer with strong Networking and IT Support skills',
      icon: 'target',
      accent: 'pink',
    },
    {
      id: 'focus',
      label: 'CORE FOCUS',
      value: 'Developing websites, learning programming, and exploring how computer systems and networks work',
      icon: 'cpu',
      accent: 'coral',
    },
    {
      id: 'belief',
      label: 'GUIDING BELIEF',
      value: 'Dedication, continuous learning, creativity, and the willingness to face challenges',
      icon: 'sparkles',
      accent: 'yellow',
    },
  ],

  // 5. EDUCATION TIMELINE (TODO: Fill in your past schools, strands, and years)
  education: [
    {
      id: 'edu-college',
      level: 'College (Current)',
      institution: 'Northern Bukidnon State University (NBSU)',
      program: 'Bachelor of Science in Information Technology',
      period: 'Present', // TODO: e.g. '2023 – Present'
      details:
        'Focusing on web development, software engineering fundamentals, database management, and computer networking.',
      shape: 'circle',
      accent: 'mint',
      isTodo: false,
    },
    {
      id: 'edu-shs',
      level: 'Senior High School',
      institution: 'TODO: Your Senior High School Name', // TODO: Replace with your SHS name
      program: 'TODO: Strand / Track (e.g., ICT / STEM / TVL)', // TODO: Replace with your strand
      period: 'TODO: YYYY – YYYY', // TODO: Replace with years attended
      details:
        'TODO: Add key academic highlights, tech clubs, or honors achieved during Senior High School.',
      shape: 'square',
      accent: 'pink',
      isTodo: true,
    },
    {
      id: 'edu-jhs',
      level: 'Junior High School',
      institution: 'TODO: Your Junior High School Name', // TODO: Replace with your JHS name
      program: 'Secondary Education',
      period: 'TODO: YYYY – YYYY', // TODO: Replace with years attended
      details:
        'TODO: Add notable subjects, awards, or early technology interests from Junior High School.',
      shape: 'triangle',
      accent: 'yellow',
      isTodo: true,
    },
    {
      id: 'edu-elem',
      level: 'Elementary',
      institution: 'TODO: Your Elementary School Name', // TODO: Replace with your Elementary school
      program: 'Primary Education',
      period: 'TODO: YYYY – YYYY', // TODO: Replace with years attended
      details:
        'TODO: Optional milestone or foundational achievement to highlight.',
      shape: 'squiggle',
      accent: 'coral',
      isTodo: true,
    },
  ],

  // 6. SKILLS STICKER CLOUD (TODO: Add, remove, or reorder skills as you grow)
  skills: [
    {
      id: 'web-dev',
      category: 'Web Development',
      accent: 'mint',
      items: [
        'HTML5 & Semantic Markup',
        'CSS3 & Responsive Design',
        'JavaScript',
        'TypeScript (Learning)',
        'React',
        'UI Layout & Prototyping',
      ],
    },
    {
      id: 'software-dev',
      category: 'Software Development',
      accent: 'pink',
      items: [
        'Programming Fundamentals',
        'Object-Oriented Concepts',
        'Problem Solving & Logic',
        'Git & Version Control',
        'Debugging & Testing',
        'Algorithmic Thinking',
      ],
    },
    {
      id: 'database',
      category: 'Database Management',
      accent: 'yellow',
      items: [
        'SQL Queries',
        'Relational Schema Design',
        'Data Modeling (ERD)',
        'CRUD Operations',
        'Database Normalization',
      ],
    },
    {
      id: 'networking-support',
      category: 'Networking and IT Support',
      accent: 'coral',
      items: [
        'Network Fundamentals',
        'IP Addressing & Subnetting',
        'Hardware Troubleshooting',
        'OS Installation & Setup',
        'System Maintenance',
        'Technical Support',
      ],
    },
  ],

  // 7. PROJECTS DECK (TODO: Replace these 3 placeholder projects with your real work)
  projects: [
    {
      id: 'proj-1',
      title: 'Campus Task & Schedule Helper',
      description:
        'TODO: Placeholder project — replace with a real web app you built (e.g., an academic planner, portal, or interactive student tool) with screenshots and live links.',
      tags: ['React', 'TypeScript', 'CSS Tokens', 'LocalStorage'],
      accent: 'mint',
      motif: 'grid',
      liveUrl: '', // TODO: Add deployed URL when ready
      repoUrl: '', // TODO: Add GitHub repo URL when ready
      isPlaceholder: true,
    },
    {
      id: 'proj-2',
      title: 'Database Inventory & Records System',
      description:
        'TODO: Placeholder project — replace with a software or database management project demonstrating CRUD workflows, structured tables, and clean reporting.',
      tags: ['SQL', 'Database Design', 'CRUD', 'UI Forms'],
      accent: 'pink',
      motif: 'waves',
      liveUrl: '',
      repoUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'proj-3',
      title: 'LAN & Workstation Diagnostics Guide',
      description:
        'TODO: Placeholder project — replace with a networking, packet-tracer lab, or IT support toolkit project showing how systems and networks connect.',
      tags: ['Networking', 'Subnetting', 'IT Support', 'Documentation'],
      accent: 'yellow',
      motif: 'network',
      liveUrl: '',
      repoUrl: '',
      isPlaceholder: true,
    },
  ],

  // 8. SOCIAL LINKS (TODO: Replace `#` / example URLs with your real profile links)
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'TODO: @gabriel-panis',
      url: 'https://github.com/', // TODO: Replace with your GitHub profile URL
      icon: 'github',
      accent: 'mint',
      isTodo: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'TODO: Gabriel S. Panis',
      url: 'https://www.linkedin.com/', // TODO: Replace with your LinkedIn profile URL
      icon: 'linkedin',
      accent: 'pink',
      isTodo: true,
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'TODO: Gabriel Panis',
      url: 'https://www.facebook.com/', // TODO: Replace with your Facebook profile URL
      icon: 'facebook',
      accent: 'yellow',
      isTodo: true,
    },
  ],

  // 9. CONTACT SECTION (TODO: Update email with your real email address)
  contact: {
    headline: "Let's build something.",
    subline:
      'Have a project idea, internship opportunity, or tech question? Drop a message or connect below.',
    email: 'gabriel.panis@example.com', // TODO: Replace with your real email address
    availabilityNote:
      'Currently studying IT at Northern Bukidnon State University and open to learning opportunities.',
  },
};
