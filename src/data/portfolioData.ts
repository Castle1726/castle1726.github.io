export interface Project {
  id: string;
  title: string;
  category: 'Coursework' | 'Web Development' | 'Hardware Mod' | 'Academic Coursework' | 'Game Development';
  skillsSubtitle?: string;
  description: string;
  bulletPoints?: string[];
  tags: string[];
  hasInteractiveDemo?: boolean;
  githubUrl?: string;
}

export interface WorkExperience {
  organization: string;
  role: string;
  location: string;
  period: string;
  responsibilities: string[];
}

export interface Education {
  institution: string;
  location: string;
  degree: string;
  timing: string;
  honors?: string;
}

export interface Leadership {
  organization: string;
  description: string;
}

export interface PopCulturePick {
  id: string;
  category: 'Song' | 'Movie';
  title: string;
  artistOrYear: string;
  youtubeUrl: string;
  youtubeId: string;
  vibe: string;
  note: string;
}

export const PERSONAL_INFO = {
  name: 'Dyson Castillo',
  role: 'Computer Science Student',
  minor: 'Cybersecurity Minor',
  institution: 'University of Texas Rio Grande Valley (UTRGV)',
  location: 'Edinburg, TX',
  email: 'Dyson.castillo@gmail.com',
  studentEmail: 'dyson.castillo01@utrgv.edu',
  phone: '(956) 564-2741',
  tagline: 'Computer Science student interested in defensive security, hardware modding, and software engineering.',
  bioLead:
    "I'm a Computer Science student minoring in Cybersecurity. I'm mainly interested in defensive security—keeping systems, software, and user data safe.",
  bioSecondary:
    "When I'm not studying or working on tech projects, you'll usually find me working out at the gym, hanging out and eating with friends, or teaming up for multiplayer games.",
  focusTags: ['Cybersecurity', 'Digital Systems', 'Hardware & Modding'],
};

export const EDUCATION_LIST: Education[] = [
  {
    institution: 'University of Texas Rio Grande Valley',
    location: 'Edinburg, TX',
    degree: 'Bachelor of Science in Computer Science',
    timing: 'Anticipated: Fall 2027',
  },
  {
    institution: 'San Benito High School',
    location: 'San Benito, TX',
    degree: 'High School Diploma | GPA: 3.96',
    timing: 'Graduated: May 2023',
    honors: 'NASA Aerospace Scholar (2021–2022)',
  },
];

export const TECHNICAL_SKILLS = {
  languages: ['Python', 'Java', 'C++', 'SQL', 'HTML5', 'CSS3'],
  tools: ['Git', 'GitHub', 'Visual Studio Code', 'Visual Studio'],
  certifications: ['Microsoft Excel Certified', 'CPR Certified'],
};

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    organization: 'University Recreation Center',
    role: 'Facility Operations Staff',
    location: 'Edinburg, TX',
    period: 'Fall 2023 – Present',
    responsibilities: [
      'Maintain daily facility operations to ensure a safe, organized, and accessible environment for students and staff.',
      'Inspect, troubleshoot, and perform routine maintenance and repairs on recreational equipment and hardware.',
      'Coordinate floor logistics and operational support for special campus events and structured group activities.',
      'Resolve patron inquiries efficiently while enforcing all facility safety and operating regulations.',
    ],
  },
  {
    organization: 'City of Harlingen Parks and Recreation',
    role: 'Seasonal Recreation Assistant',
    location: 'Harlingen, TX',
    period: 'Summer 2023',
    responsibilities: [
      'Monitored daily activities and maintained safety procedures for groups of 30–40 youth participants.',
      'Communicated clearly with parents and guardians to address questions, program updates, and operational concerns.',
      'Collaborated within a team of recreation staff to organize activity schedules, manage materials, and execute events.',
    ],
  },
];

export const LEADERSHIP_ACTIVITIES: Leadership[] = [
  {
    organization: 'Saint Benedict Church',
    description: 'Managed event booths, coordinated logistics, and instructed community participants.',
  },
  {
    organization: 'Loaves and Fishes',
    description: 'Prepared and served meals to support community members and address local food insecurity.',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'digital-systems-labs',
    title: 'Digital Systems Labs',
    category: 'Academic Coursework',
    description:
      'Hands-on lab work focused on core digital logic, circuit behaviors, and binary systems architecture.',
    tags: ['Digital Logic', 'Circuit Behaviors', 'Binary Systems Architecture'],
    hasInteractiveDemo: true,
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio & Responsive Web Projects',
    category: 'Web Development',
    skillsSubtitle: 'HTML5, CSS3, Bootstrap, Git',
    description:
      'A responsive portfolio site built using HTML5, CSS3, and the Bootstrap framework to highlight current projects and interests.',
    bulletPoints: [
      'Designed and deployed responsive web interfaces emphasizing clean visual hierarchy, semantic layout, and structured grid design.',
      'Implemented version control workflows using Git and GitHub for continuous tracking, commit integrity, and change management.',
    ],
    tags: ['HTML5', 'CSS3', 'Bootstrap', 'Git', 'Responsive Design'],
  },
  {
    id: 'transparent-lcd-mod',
    title: 'Transparent LCD monitor prototype',
    category: 'Hardware Mod',
    description:
      'Custom hardware build is a work in progress with a transparent LCD panel for live system stats and custom visuals.',
    tags: ['Hardware Mod', 'Transparent LCD', 'System Stats', 'Prototyping'],
    hasInteractiveDemo: true,
  },
  {
    id: 'database-application-concepts',
    title: 'Database & Application Development Concepts',
    category: 'Academic Coursework',
    skillsSubtitle: 'Python, SQL, Relational Design',
    description:
      'Core academic coursework exploring relational modeling, query optimization, and object-oriented software patterns.',
    bulletPoints: [
      'Implemented relational schema models and performed structured data retrieval and querying exercises using SQL.',
      'Developed modular applications focusing on object-oriented programming, data structures, and maintainable software patterns.',
    ],
    tags: ['Python', 'SQL', 'Relational Design', 'OOP', 'Data Structures'],
  },
  {
    id: 'fighting-game',
    title: '2D Fighting Game',
    category: 'Game Development',
    skillsSubtitle: 'Java, Swing, 2D Physics & AI Logic',
    description:
      'A custom 2D arcade fighting game built in Java featuring real-time collision detection, active strike hitboxes, single-player Vs CPU with selectable AI difficulty, and local 2-player combat.',
    bulletPoints: [
      'Engineered core combat physics, jump arcs, active strike hitboxes, hurtbox collision logic, and damage scaling in Java.',
      'Developed single-player Vs CPU mode with selectable AI difficulty states (Easy, Medium, Hard) and local 2-player combat.',
      'Implemented full game state machine with character sprite animations, 60-second round clock, and win-state overlays.',
    ],
    githubUrl: 'https://github.com/Castle1726/fighting-game',
    tags: ['Java', 'Swing', 'Game Dev', 'Hitbox Physics', 'AI Opponent', 'Multiplayer'],
    hasInteractiveDemo: false,
  },
];

export const POP_CULTURE_PICKS: PopCulturePick[] = [
  {
    id: 'just-a-friend',
    category: 'Song',
    title: 'Just a Friend',
    artistOrYear: 'Biz Markie',
    youtubeUrl: 'https://www.youtube.com/watch?v=OYbkWyqKO9o',
    youtubeId: 'OYbkWyqKO9o',
    vibe: '',
    note: '',
  },
  {
    id: 'thoughts-of-you',
    category: 'Song',
    title: 'Thoughts Of You',
    artistOrYear: 'Ole 60',
    youtubeUrl: 'https://www.youtube.com/watch?v=57Hsgks0qoU',
    youtubeId: '57Hsgks0qoU',
    vibe: '',
    note: '',
  },
  {
    id: 'streets-of-fire',
    category: 'Movie',
    title: 'Streets of Fire',
    artistOrYear: '1984',
    youtubeUrl: 'https://www.youtube.com/watch?v=lEOvn2IaLMM',
    youtubeId: 'lEOvn2IaLMM',
    vibe: '',
    note: '',
  },
];
