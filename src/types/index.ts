export interface FAQ {
  question: string;
  answer: string;
}

export interface Essay {
  slug: string;
  title: string;
  seoTitle?: string;
  excerpt: string;
  date: string;
  dateModified?: string;
  category: EssayCategory;
  tags: string[];
  readingTime: string;
  featured?: boolean;
  flagship?: boolean;
  coverImage?: string;
  coverImageCaption?: string;
  coverImageCredit?: string;
  faqs?: FAQ[];
  hidden?: boolean;
  content: string;
}

export interface EssayMeta {
  slug: string;
  title: string;
  seoTitle?: string;
  excerpt: string;
  date: string;
  dateModified?: string;
  category: EssayCategory;
  tags: string[];
  readingTime: string;
  featured?: boolean;
  flagship?: boolean;
  coverImage?: string;
  coverImageCaption?: string;
  coverImageCredit?: string;
  faqs?: FAQ[];
  hidden?: boolean;
}

export type EssayCategory =
  | "opportunity"
  | "future-of-work"
  | "india"
  | "odisha"
  | "kalahandi"
  | "odia"
  | "travel"
  | "entrepreneurship"
  | "philosophy"
  | "hiring"
  | "frameworks";

export const CATEGORY_LABELS: Record<EssayCategory, string> = {
  opportunity: "Opportunity",
  "future-of-work": "Future of Work",
  india: "India",
  odisha: "Odisha",
  kalahandi: "Kalahandi",
  odia: "ଓଡ଼ିଆ",
  travel: "Travel",
  entrepreneurship: "Entrepreneurship",
  philosophy: "Philosophy",
  hiring: "Hiring",
  frameworks: "Frameworks",
};

export const CATEGORY_IMAGES: Record<EssayCategory, string> = {
  opportunity: "/categories/opportunity.jpg",
  "future-of-work": "/categories/future-of-work.jpg",
  india: "/categories/india.jpg",
  odisha: "https://images.unsplash.com/photo-1779861656340-5b28470e18e5?w=1200&q=80&auto=format&fit=crop",
  kalahandi: "/categories/kalahandi.jpg",
  odia: "https://images.unsplash.com/photo-1598323646582-18d2101c9aad?w=1200&q=80&auto=format&fit=crop",
  travel: "/categories/travel.jpg",
  entrepreneurship: "/categories/entrepreneurship.jpg",
  philosophy: "/categories/philosophy.jpg",
  hiring: "/categories/hiring.jpg",
  frameworks: "/Essay Pictures/The information Gap.jpeg",
};

export const CATEGORY_DESCRIPTIONS: Record<EssayCategory, string> = {
  opportunity:
    "On how opportunity shapes lives, societies, and the arc of human progress.",
  "future-of-work":
    "AI, automation, and how the nature of work is being transformed.",
  india:
    "Infrastructure, technology, policy, and the making of a new India.",
  odisha:
    "Development, tourism, culture, and the untapped potential of a remarkable state.",
  kalahandi:
    "Where I come from, what it taught me, and why it still shapes how I think about everything.",
  odia:
    "ଓଡ଼ିଆ ଭାଷାରେ ଲେଖା। ଓଡ଼ିଶା, ଆମ ମାଟି, ଆମ ଦାୟିତ୍ୱ।",
  travel:
    "What crossing borders teaches us about perspective, people, and identity.",
  entrepreneurship:
    "Building things, executing with conviction, and thinking long-term.",
  philosophy:
    "On learning, identity, perspective, and the examined life.",
  hiring:
    "Why executive hiring fails, what better looks like, and the infrastructure that fixes it.",
  frameworks:
    "Mental models for thinking about opportunity, hiring, and human potential.",
};

export interface Collection {
  id: string;
  title: string;
  description: string;
  essays: string[]; // slugs
  tags: string[];
}

export interface ReadingPath {
  id: string;
  title: string;
  description: string;
  essays: string[]; // slugs in order
}

export interface Framework {
  id: string;
  title: string;
  tagline: string;
  description: string;
  steps: string[];
  color: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
  location?: string;
  type: "origin" | "education" | "career" | "company" | "milestone" | "writing";
}
