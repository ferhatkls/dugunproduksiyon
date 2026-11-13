export interface StoryItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[]; // Editorial paragraphs
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  coverImage: string;
  galleryImages?: string[];
  tags: string[];
  seoKeywords: string[];
}
