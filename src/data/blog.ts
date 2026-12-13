export const SUBSTACK_URL = "https://tylerdial1818.substack.com/";

export interface BlogPost {
  title: string;
  tag: string;
  date: string;
  href: string;
}

/** Writing shown on the homepage. All writing lives on Substack. */
export const blogPosts: BlogPost[] = [
  {
    title: "The AI Transition Has Started",
    tag: "Substack",
    date: "February 2026",
    href: "https://tylerdial1818.substack.com/p/the-ai-transition-has-started",
  },
];
