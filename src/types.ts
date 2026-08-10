export interface Project {
  id: string;
  title: string;
  category: 'Branding' | 'Digital Marketing' | 'Web & App' | 'Creative Campaigns' | 'Content & Video' | 'Branding & Packaging';
  filterTag: string;
  subtitle: string;
  description: string;
  bgImage: string;
  accentColor?: string;
  stats?: { label: string; value: string }[];
  client?: string;
  year?: string;
  challenge?: string;
  solution?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  color: string;
  bgSplatter: string;
  details?: string[];
}

export interface Article {
  id: string;
  title: string;
  category: string;
  summary: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  featured?: boolean;
  content?: string[];
}

export interface JobRole {
  id: string;
  title: string;
  team: string;
  location: string;
  type: string;
  iconBg: string;
  color: string;
  description: string;
  requirements: string[];
}

export interface TeamMember {
  id: string;
  title: string;
  role: string;
  bgSplashColor: string;
  image: string;
}

export interface StatItem {
  value: string;
  label: string;
  icon: string;
}
