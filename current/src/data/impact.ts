import type { Achievement, Certification, LeadershipExperience } from "@/types/portfolio";

export const achievements: Achievement[] = [
  {
    id: "tcs-ai-hackathon",
    title: "TCS AI Hackathon",
    period: "Oct 2026",
    detail: "Developed QualiTrust AI at the TCS-conducted hackathon at BIT.",
    relatedProjectSlug: "qualitrust-ai",
    verification: "resume-verified",
  },
  {
    id: "cicada-2025",
    category: "Hackathon finalist",
    title: "Finalist · CICADA 2025",
    detail: "National-level hackathon at KPR Institute of Engineering and Technology.",
    relatedProjectSlug: "farmer-assistant",
    verification: "resume-verified",
  },
  {
    id: "leetcode",
    category: "Practice & problem-solving",
    title: "LeetCode",
    detail: "Solved 80+ Data Structures and Algorithms problems.",
    verification: "resume-verified",
  },
];

export const leadershipExperiences: LeadershipExperience[] = [
  {
    role: "Community Lead — Agentic AI & LLM Optimization",
    period: "Aug 2026–Present",
    detail: "Guide student learning.",
    verification: "resume-verified",
  },
  {
    role: "Intellix ’26 Hackathon",
    detail: "Assisted with team evaluation and technical guidance.",
    verification: "resume-verified",
  },
];

export const certifications: Certification[] = [
  { title: "Machine Learning Foundations", issuer: "AWS", verification: "resume-verified" },
  { title: "Generative AI", issuer: "AWS", verification: "resume-verified" },
  { title: "Cloud 101", issuer: "AWS", verification: "resume-verified" },
  { title: "Web Development Fundamentals", issuer: "IBM", verification: "resume-verified" },
  { title: "Introduction to Cyber Security", issuer: "Cisco", verification: "resume-verified" },
];
