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
