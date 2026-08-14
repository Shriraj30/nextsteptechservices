// Replace each entry with a real project once available.
// category must be one of: data | powerbi | web | ai | python

export const projects = [
  {
    id: "proj-01",
    category: "data",
    categoryLabel: "Data Analytics",
    title: "Sales Analytics Dashboard",
    description:
      "Placeholder project. Replace with a short summary of the business problem, the data involved, and the outcome.",
    stack: ["Python", "Pandas", "SQL"],
    image: "/projects/sales-analytics-dashboard.svg",
    github: null, // e.g. "https://github.com/your-repo"
    demo: null, // e.g. "https://your-demo-link.com"
  },
  {
    id: "proj-02",
    category: "powerbi",
    categoryLabel: "Power BI",
    title: "Business Performance Dashboard",
    description:
      "Placeholder project. Replace with a short summary of the reporting goal, the data sources, and the key visuals delivered.",
    stack: ["Power BI", "DAX", "Power Query"],
    image: "/projects/business-performance-dashboard.svg",
    github: null,
    demo: null,
  },
  {
    id: "proj-03",
    category: "web",
    categoryLabel: "Web Development",
    title: "Management / Service Platform",
    description:
      "Placeholder project. Replace with a short summary of the platform, its core modules, and who it was built for.",
    stack: ["React", "Node.js", "MongoDB"],
    image: "/projects/management-service-platform.svg",
    github: null,
    demo: null,
  },
  {
    id: "proj-04",
    category: "ai",
    categoryLabel: "AI / Machine Learning",
    title: "Prediction / Recommendation System",
    description:
      "Placeholder project. Replace with a short summary of the model type, the training data, and what it predicts or recommends.",
    stack: ["Python", "scikit-learn", "Pandas"],
    image: "/projects/prediction-recommendation-system.svg",
    github: null,
    demo: null,
  },
  {
    id: "proj-05",
    category: "python",
    categoryLabel: "Python & SQL",
    title: "Data Processing & Analytics System",
    description:
      "Placeholder project. Replace with a short summary of the pipeline, the automation involved, and the reporting produced.",
    stack: ["Python", "SQL", "Automation"],
    image: "/projects/data-processing-analytics-system.svg",
    github: null,
    demo: null,
  },
  {
    id: "proj-06",
    category: "web",
    categoryLabel: "Web Development",
    title: "Internal Tooling Interface",
    description:
      "Placeholder project. Replace with a short summary of the internal tool, the workflow it supports, and its impact.",
    stack: ["React", "Tailwind CSS", "REST API"],
    image: "/projects/internal-tooling-interface.svg",
    github: null,
    demo: null,
  },
];

export const filters = [
  { key: "all", label: "All" },
  { key: "data", label: "Data" },
  { key: "powerbi", label: "Power BI" },
  { key: "web", label: "Web" },
  { key: "ai", label: "AI" },
  { key: "python", label: "Python" },
];
