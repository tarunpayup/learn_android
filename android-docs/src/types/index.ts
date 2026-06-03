
export interface ContentHeading {
  id: string;
  title: string;
  level: 'h2' | 'h3' | 'h4';
  children?: ContentHeading[];
}

export interface ContentSection {
  id: string;
  title: string;
  content: string;
  type: 'paragraph' | 'code' | 'mcq' | 'practice' | 'definition' | 'example' | 'flowchart';
}

export interface Topic {
  id: string;
  title: string;
  slug: string;
  description: string;
  sections: ContentSection[];
  headings: ContentHeading[];
  relatedLinks?: Array<{ title: string; url: string }>;
}

export interface SubCategory {
  id: string;
  title: string;
  slug: string;
  topics: Topic[];
}

export interface Category {
  id: string;
  title: string;
  slug: string;
  subcategories: SubCategory[];
}

export interface ContentData {
  categories: Category[];
}
