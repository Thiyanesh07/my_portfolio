import type { EcosystemDomain } from "@/types/portfolio";

export const ecosystemDomains: EcosystemDomain[] = [
  {
    id: "generative-ai", number: "01", title: "Generative AI", shortLabel: "GEN",
    description: "Grounded generation and evaluation workflows for systems that need to reason with retrieved evidence.",
    skills: ["Large Language Models", "Hybrid Vector and Graph RAG", "GraphRAG", "Multi-Hop Reasoning", "Temporal Resolution", "Prompt Engineering", "LLM Evaluation", "Hallucination Detection", "Response Quality Evaluation", "AI Security Assessment", "Hugging Face"],
    projectSlugs: ["juris-ai", "farmer-assistant"],
  },
  {
    id: "agentic-ai", number: "02", title: "Agentic AI", shortLabel: "AGT",
    description: "Structured multi-agent workflows for testing, risk analysis, diagnosis, and quality validation.",
    skills: ["Multi-Agent Systems", "Agent Orchestration", "LangGraph", "Agentic Workflows"],
    projectSlugs: ["qualitrust-ai"],
  },
  {
    id: "machine-learning", number: "03", title: "Machine Learning & Data Science", shortLabel: "ML",
    description: "From exploration to evaluation: shaping data into reproducible, testable predictive workflows.",
    skills: ["Machine Learning", "Exploratory Data Analysis", "Feature Engineering", "Model Evaluation", "scikit-learn", "Pandas", "NumPy", "Matplotlib"],
    projectSlugs: ["smartphone-addiction-prediction"],
  },
  {
    id: "computer-vision", number: "04", title: "Deep Learning & Computer Vision", shortLabel: "CV",
    description: "Visual intelligence for real-time systems, combining deep-learning foundations with practical computer-vision pipelines.",
    skills: ["Deep Learning", "PyTorch", "TensorFlow", "Keras", "YOLO", "OpenCV", "Image Segmentation", "Multi-Camera Face Tracking", "Real-Time Inference"],
    projectSlugs: ["face-recognition-attendance"],
  },
  {
    id: "backend-retrieval", number: "05", title: "Backend, Databases & Retrieval", shortLabel: "SYS",
    description: "The service, storage, and retrieval layers that let AI applications deliver traceable, usable results.",
    skills: ["FastAPI", "REST APIs", "API Integration", "PostgreSQL", "Neo4j", "FAISS"],
    projectSlugs: ["juris-ai", "qualitrust-ai", "face-recognition-attendance", "farmer-assistant"],
  },
  {
    id: "engineering-tools", number: "06", title: "Engineering Tools & CS Fundamentals", shortLabel: "ENG",
    description: "Core programming and delivery practices that keep experiments organized, versioned, and maintainable.",
    skills: ["Python", "Java", "C", "SQL", "Git", "GitHub", "Docker", "MLflow", "Data Structures and Algorithms"],
    projectSlugs: ["juris-ai", "qualitrust-ai", "smartphone-addiction-prediction"],
  },
];
