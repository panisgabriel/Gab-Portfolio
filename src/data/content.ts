/**
 * ============================================================================
 * PORTFOLIO CONTENT CONFIGURATION (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * Edit this file to update all text, education history, skills, projects,
 * social links, and contact information across the entire portfolio.
 *
 * Fields marked with `TODO` are placeholders ready for your real details.
 */

import type { IconName } from '../assets/icons';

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
  /** Student ID number or code shown on the badge */
  badgeCode: string;
  /** Path to downloadable CV PDF in public/ */
  cvUrl: string;
}

export interface InfoCardItem {
  id: string;
  /** Small uppercase mono label (e.g., CURRENT INSTITUTION) */
  label: string;
  /** Main card value */
  value: string;
  /** Typed sprite icon name */
  icon: IconName;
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
  /** Typed sprite icon name for the category badge */
  icon: IconName;
  accent: AccentTone;
  /** List of skill sticker chips in this group */
  items: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  /** Optional contributor role badge (e.g., 'Team Member', 'Lead Developer') */
  role?: string;
  /** Short summary shown on the card */
  description: string;
  /** Technology stack tags */
  tags: string[];
  /** Visual accent for the halftone preview header */
  accent: AccentTone;
  /** Geometric motif displayed in the preview area */
  motif: 'grid' | 'waves' | 'network';
  /** Optional live preview URL */
  liveUrl?: string;
  /** Optional source repository URL */
  repoUrl?: string;
  /** Shows a placeholder badge when true */
  isPlaceholder: boolean;
}

export interface SocialLink {
  id: string;
  label: string;
  /** Handle or short display text */
  handle: string;
  /** Full URL (TODO: replace with real profile links) */
  url: string;
  icon: IconName;
  accent: AccentTone;
  isTodo?: boolean;
}

export interface ContactInfo {
  headline: string;
  subline: string;
  /** Primary email address for mailto links and copy button */
  email: string;
  /** Primary phone number for tel: links */
  phone: string;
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
    role: 'Information Technology student, Northern Bukidnon State College',
    institution: 'Northern Bukidnon State College',
    location: 'Manolo Fortich, Bukidnon', // TODO: Confirm or update your preferred city/province
    statusBadge: 'Open to internships & collaborations',
    badgeCode: 'BSIT • NBSC',
    cvUrl: '/Gabriel-S-Panis-CV.pdf',
  },

  // 2. INTRO PARAGRAPHS
  introParagraphs: [
    'Hello! I am Gabriel S Panis, an Information Technology student at Northern Bukidnon State College. I am passionate about technology, programming, and developing innovative digital solutions.',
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
      value: 'Northern Bukidnon State College (NBSC)',
      icon: 'institution',
      accent: 'mint',
    },
    {
      id: 'goal',
      label: 'CAREER GOAL',
      value: 'Aspiring Web Developer with strong Networking and IT Support skills',
      icon: 'goal',
      accent: 'pink',
    },
    {
      id: 'focus',
      label: 'CORE FOCUS',
      value: 'Developing websites, learning programming, and exploring how computer systems and networks work',
      icon: 'focus',
      accent: 'coral',
    },
    {
      id: 'belief',
      label: 'GUIDING BELIEF',
      value: 'Dedication, continuous learning, creativity, and the willingness to face challenges',
      icon: 'belief',
      accent: 'yellow',
    },
  ],

  // 5. EDUCATION TIMELINE (TODO: Fill in your past schools, strands, and years)
  education: [
    {
      id: 'edu-college',
      level: 'College (Current)',
      institution: 'Northern Bukidnon State College (NBSC)',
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
      institution: 'Alae National High School',
      program: 'Senior High School', // TODO: Add your specific strand/track if desired
      period: 'Completed', // TODO: Add years attended if desired (e.g., 2021 – 2023)
      details:
        'Completed Senior High School studies at Alae National High School.',
      shape: 'square',
      accent: 'pink',
      isTodo: false,
    },
    {
      id: 'edu-jhs',
      level: 'Junior High School',
      institution: 'Alae National High School',
      program: 'Junior High School',
      period: 'Completed', // TODO: Add years attended if desired
      details:
        'Completed Junior High School studies at Alae National High School.',
      shape: 'triangle',
      accent: 'yellow',
      isTodo: false,
    },
    {
      id: 'edu-elem',
      level: 'Elementary',
      institution: 'Gusa Elementary School',
      program: 'Primary Education',
      period: 'Completed', // TODO: Add years attended if desired
      details:
        'Completed primary education at Gusa Elementary School.',
      shape: 'squiggle',
      accent: 'coral',
      isTodo: false,
    },
  ],

  // 6. SKILLS STICKER CLOUD (TODO: Add, remove, or reorder skills as you grow)
  skills: [
    {
      id: 'web-dev',
      category: 'Web Development',
      icon: 'webapp',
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
      icon: 'code',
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
      icon: 'database',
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
      icon: 'network',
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

  // 7. PROJECTS
  projects: [
    {
      id: 'bulig-quest',
      title: 'BULIG Quest',
      role: 'Team Member',
      description:
        "Bukidnon's Unified Literacy and Intervention Gateway — a gamified reading web app for Grade 1 to Grade 6 pupils of DepEd Division of Bukidnon with leveled reading modules, Word Coach voice reading, ReadCam verification, class heatmaps, offline lessons, and teacher/admin dashboards.",
      tags: ['PHP 8', 'MySQL', 'JavaScript', 'HTML & CSS', 'Web Speech API', 'PWA'],
      accent: 'mint',
      motif: 'grid',
      liveUrl: 'https://bit.ly/depedbulig',
      repoUrl: 'https://github.com/carlbnj7/BULIG-Quest',
      isPlaceholder: false,
    },
  ],

  // 8. SOCIAL LINKS
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      handle: '@panisgabriel',
      url: 'https://github.com/panisgabriel',
      icon: 'github',
      accent: 'mint',
      isTodo: false,
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'gabriel.panis.570445',
      url: 'https://www.facebook.com/gabriel.panis.570445',
      icon: 'facebook',
      accent: 'yellow',
      isTodo: false,
    },
    // Optional: uncomment and add your URL when ready
    // {
    //   id: 'linkedin',
    //   label: 'LinkedIn',
    //   handle: 'Gabriel S. Panis',
    //   url: 'https://www.linkedin.com/in/your-handle',
    //   icon: 'linkedin',
    //   accent: 'pink',
    //   isTodo: false,
    // },
  ],

  // 9. CONTACT SECTION
  contact: {
    headline: "Let's build something.",
    subline:
      'Have a project idea, internship opportunity, or tech question? Drop a message or connect below.',
    email: 'gabrielpanis09@gmail.com',
    phone: '09557183262',
    availabilityNote:
      'Currently studying IT at Northern Bukidnon State College and open to learning opportunities.',
  },
};
