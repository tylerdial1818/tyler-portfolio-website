export const SITE_URL = "https://www.tylerdial.dev";
export const SITE_NAME = "Tyler Dial";
export const SITE_TITLE = "Tyler Dial - Data Scientist & AI / ML Engineer";
export const SITE_DESCRIPTION =
  "Portfolio of Tyler Dial. Building data science applications with production-grade engineering.";

/** Routes included in the sitemap, with their page titles and descriptions. */
export const ROUTES = {
  projects: {
    path: "/projects",
    title: "Projects",
    description:
      "Data science and AI projects by Tyler Dial, from prototype to deployed product.",
  },
  about: {
    path: "/about",
    title: "About",
    description:
      "About Tyler Dial: background in data science and agentic AI engineering, toolkit and experience.",
  },
  books: {
    path: "/books",
    title: "Books",
    description: "What Tyler Dial is reading, and everything read since 2021.",
  },
  connect: {
    path: "/connect",
    title: "Connect",
    description:
      "Get in touch with Tyler Dial about collaborations, AI prototypes and data science work.",
  },
} as const;
