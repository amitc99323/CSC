export interface Service {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description?: string;
  category?: string;
  processing_time?: string;
  fee?: string;
  image?: string;
}

export interface Template {
  id: string;
  slug: string;
  title: string;
  description?: string;
  format?: string;
  previewImages?: string[];
  downloads?: number;
}

export interface Tool {
  id: string;
  slug: string;
  title: string;
  description?: string;
  category?: string;
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt?: string;
  content?: string;
  author?: string;
  published_at?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}
