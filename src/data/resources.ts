export type Resource = {
  slug: string;
  title: string;
  summary: string;
  format: string;
  action: string;
  cover: "roadmap" | "python";
  /** Path inside /public, such as "/files/ai-engineer-roadmap.pdf". The button says "Coming soon" until this is set. */
  file?: string;
  page?: string;
};

export const resources: Resource[] = [
  {
    slug: "ai-engineer-roadmap",
    title: "AI Engineer Roadmap",
    summary: "What to learn, in what order, to go from first Python script to shipped AI product.",
    format: "PDF guide, free",
    action: "Download PDF",
    cover: "roadmap",
    page: "/resources/ai-engineer-roadmap",
  },
  {
    slug: "python-basics",
    title: "Python Basics Course",
    summary:
      "A beginner course with short lessons, exercises and worked solutions you can run yourself.",
    format: "ZIP with PDF and exercises, free",
    action: "Download ZIP",
    cover: "python",
  },
];

export const anyResourceReady = resources.some((resource) => resource.file);

export const roadmapStages = [
  {
    title: "Python and maths",
    text: "Functions, data structures, and the algebra and statistics that models rely on.",
  },
  {
    title: "Working with data",
    text: "Cleaning, exploring and plotting data with pandas and NumPy.",
  },
  {
    title: "Machine learning",
    text: "Training, comparing and testing models with scikit-learn.",
  },
  {
    title: "Deep learning",
    text: "How neural networks learn, and when they are worth the cost.",
  },
  {
    title: "LLM apps and agents",
    text: "Prompts, retrieval, tools and checking what the model says.",
  },
  {
    title: "Shipping to production",
    text: "APIs, Docker, monitoring and running on limited hardware.",
  },
];
