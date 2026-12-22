import { join } from "node:path";

/** A run of lectures (by lecture number) grouped under one heading in a course TOC. */
export interface TocPart {
  title: string;
  from: number;
  to: number;
}

export interface Course {
  /** Course number: the directory under courses/, the URL segment, and the displayed title. */
  id: string;
  subtitle: string;
  semester: string;
  summary: string;
  /** Splits the course TOC into parts; without it the TOC is a flat lecture list. */
  tocParts?: TocPart[];
}

export const COURSES: Course[] = [
  {
    id: "18.701",
    subtitle: "Algebra I",
    semester: "🍂 Fall 2025",
    summary: `
      A demanding introduction to abstract algebra and linear algebra,
      dedicating roughly equal time to each.
      Begins with group and vector space definitions,
      and covers topics such as Jordan Normal Form,
      the Crystallographic Restriction, Sylow's Theorems,
      Sylvester's Law of Inertia, the Spectral Theorem,
      and matrix groups.
    `,
    tocParts: [
      { title: "Introductory Group Theory", from: 1, to: 4 },
      { title: "Fields and Vector Spaces", from: 5, to: 8 },
      { title: "Geometric Group Theory", from: 9, to: 11 },
      { title: "Group Actions", from: 12, to: 15 },
      { title: "Bilinear Forms", from: 16, to: 19 },
      { title: "Matrix Groups", from: 20, to: 22 },
    ],
  },
  {
    id: "6.1220",
    subtitle: "Design and Analysis of Algorithms",
    semester: "🌸 Spring 2026",
    summary: `
      A survey of classic algorithms and data structures
      (e.g., Union-Find, MST, Max Flow, MCMC, and FFT),
      fundamental elements of algorithmic design
      (e.g., amortized analysis, hash functions, linear programming),
      and specialized models of computation
      (e.g., approximation, streaming, and sublinear algorithms).
    `,
  },
  {
    id: "6.300",
    subtitle: "Signal Processing",
    semester: "☀️ Summer 2026",
    summary: `
      An introduction to Fourier analysis
      and its applications to audio and images.
      Topics include Fourier series and transforms,
      the Discrete Fourier Transform, sampling, convolution,
      filtering, and noise reduction.
      Notes taken through Lecture 18 of 22.
    `,
    tocParts: [
      { title: "Fourier Analysis", from: 1, to: 7 },
      { title: "Systems and Convolution", from: 8, to: 11 },
      { title: "The Discrete Fourier Transform", from: 12, to: 16 },
      { title: "The 2D Fourier Transform", from: 17, to: 18 },
    ],
  },
  {
    id: "18.650",
    subtitle: "Fundamentals of Statistics",
    semester: "☀️ Summer 2026",
    summary: `
      A fast-paced introduction to
      foundational statistical concepts and methods
      from a mathematical perspective.
      The original course occasionally handwaves
      the mathematical detail;
      these notes fill in some of those gaps.
      Notes taken through Lecture 25 of 32.
    `,
    tocParts: [
      { title: "Random Variables", from: 1, to: 6 },
      { title: "Estimators", from: 7, to: 14 },
      { title: "Hypothesis Testing", from: 15, to: 20 },
      { title: "Bayesian Inference", from: 21, to: 22 },
      { title: "Linear Regression", from: 23, to: 25 },
    ],
  },
  {
    id: "6.790",
    subtitle: "Machine Learning",
    semester: "☀️ Summer 2026",
    summary: `
      Notes taken through Lecture 16 of 24.
    `,
    tocParts: [
      { title: "Prerequisites", from: 1, to: 3 },
      { title: "Regression", from: 4, to: 8 },
      { title: "Optimization and Learnability", from: 9, to: 11 },
      { title: "Neural Networks", from: 12, to: 14 },
      { title: "Learning and Models", from: 15, to: 16 },
    ],
  },
  {
    id: "6.4210",
    subtitle: "Robotic Manipulation",
    semester: "🍂 Fall 2026",
    summary: `
      Notes taken through Lecture 11 of 20.
    `,
    tocParts: [
      { title: "Midterm I", from: 1, to: 7 },
      { title: "Midterm II", from: 8, to: 11 },
    ],
  },
  {
    id: "6.7960",
    subtitle: "Deep Learning",
    semester: "🍂 Fall 2026",
    summary: `
      Terrible notes for a terrible class.
    `,
  },
  {
    id: "18.404",
    subtitle: "Theory of Computation",
    semester: "🍂 Fall 2026",
    summary: `
      Notes taken through Lecture 21 of 25.
    `,
    tocParts: [
      { title: "Models of Computation", from: 1, to: 6 },
      { title: "Decision Problems", from: 7, to: 11 },
      { title: "Complexity Theory", from: 12, to: 19 },
      { title: "Intractibility", from: 20, to: 21 },
    ],
  },
];

export function courseDir(root: string, courseId: string): string {
  return join(root, "courses", courseId);
}

export function courseNotesDir(root: string, courseId: string): string {
  return join(courseDir(root, courseId), "notes");
}

/** Preamble shared by every course, read before the course's own. */
export function basePreamblePath(root: string): string {
  return join(root, "courses", "preamble.tex");
}

export function coursePreamblePath(root: string, courseId: string): string {
  return join(courseDir(root, courseId), "preamble.tex");
}

/** Published location of a course, under the generated `dist/` tree. */
export function courseSiteDir(root: string, courseId: string): string {
  return join(root, "dist", courseId);
}
