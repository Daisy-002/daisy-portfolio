// Edit this file to update your project list — everything downstream reads from here.
export const projects = [
  {
    id: "traceit",
    number: "01",
    title: "TraceIt",
    tagline: "Campus lost-and-found, minus the WhatsApp chaos.",
    problem:
      "Lost items on campus were tracked through scattered WhatsApp group forwards — no search, no history, easy to miss.",
    solution:
      "A dedicated web app: post what you lost or found, browse a searchable feed, and close the loop with the other person directly.",
    features: [
      "Searchable lost & found feed",
      "Post-an-item flow with photo and location",
      "Live, deployed on Netlify",
    ],
    challenges:
      "Getting the data model right for a two-sided feed (lost vs. found) without it feeling like two separate apps bolted together.",
    lessons:
      "Shipping something small and live beats a bigger thing that stays local — the deployment step surfaced problems the dev server never would have.",
    tech: ["React", "Netlify"],
    status: "Live",
    github: "https://github.com/Daisy-002",
    live: "",
    kind: "web",
    accent: "#5B6EF5",
  },
  {
    id: "jobtrackr",
    number: "02",
    title: "JobTrackr",
    tagline: "A job hunt is a dataset. This treats it like one.",
    problem:
      "Job applications tend to live in a messy spreadsheet or, worse, memory — no visibility into where the funnel actually breaks.",
    solution:
      "A React app to log every application and see the funnel — applied, interviewing, offered, rejected — as an actual chart, not a guess.",
    features: [
      "Routed views via React Router",
      "Global application state via Context API",
      "Controlled forms for logging new applications",
      "Funnel charts over the stored data",
    ],
    challenges:
      "Keeping the Context API state in sync with form updates without prop-drilling everything or over-engineering a state library into a solo project.",
    lessons:
      "Context is enough for state at this scale — reaching for Redux would have been solving a problem I didn't have yet.",
    tech: ["React", "React Router", "Context API", "Charts"],
    status: "Solo project",
    github: "https://github.com/Daisy-002",
    live: "",
    kind: "web",
    accent: "#E8542A",
  },
  {
    id: "gradebook",
    number: "03",
    title: "Gradebook",
    tagline: "An exam, in. A grade, out.",
    problem:
      "Manually grading exam scripts is slow and inconsistent between graders — same answer, different marks depending on who reads it.",
    solution:
      "An AI-powered grading tool that reads answer scripts and returns consistent, explainable grades — not just a number, but why.",
    features: [
      "AI/LLM-based grading pipeline",
      "Runs fully local — no data leaves the machine",
      "Explainable output, not just a score",
    ],
    challenges:
      "Getting grading consistency close enough to trust, and deciding to hold off on deployment rather than ship something half-validated.",
    lessons:
      "Built and functional isn't the same as ready to deploy — this one is intentionally on hold behind a bigger project, and that's a real decision, not procrastination.",
    tech: ["AI/LLM grading", "Local-first"],
    status: "Built, not deployed",
    github: "https://github.com/Daisy-002",
    live: "",
    kind: "ai",
    accent: "#8A6FF5",
  },
  {
    id: "multimodal-rag",
    number: "04",
    title: "Multimodal RAG Pipeline",
    tagline: "One query. Evidence across text, PDFs, audio, and video.",
    problem:
      "Retrieving useful evidence from mixed media is difficult when documents, audio, and video all need to be searched through one interface.",
    solution:
      "Co-built a multimodal retrieval-augmented generation pipeline during a 13-hour hackathon, covering text, PDFs, audio, and video frames.",
    features: [
      "ChromaDB retrieval across multiple media types",
      "spaCy NER and sentence-transformer embeddings",
      "Streamlit query interface with source attribution",
      "Timestamp and page-level evidence linking",
      "PDF ingestion and shared-pipeline integration",
    ],
    challenges:
      "Building and integrating a shared retrieval pipeline under a 13-hour hackathon deadline, including cross-module bugs and PDF ingestion.",
    lessons:
      "Fast collaboration matters when multiple modules must work as one system: interfaces, data flow, and evidence links have to be agreed early.",
    tech: ["ChromaDB", "spaCy", "Sentence Transformers", "Streamlit", "PDF", "Multimodal RAG"],
    status: "Hackathon · 13 hours",
    github: "https://github.com/Daisy-002",
    live: "",
    kind: "ai",
    accent: "#4FB6A6",
  },
];
