export type Page = 'home' | 'about' | 'portfolio' | 'careers';

export interface Job {
  id: string;
  title: string;
  location: string;
  type: string;
  department: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  size: 'small' | 'large' | 'medium';
}

export interface Director {
  id: string;
  name: string;
  role: string;
  image: string;
}
