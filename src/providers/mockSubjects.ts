import { Subject } from "@/types";

export const mockSubjects: Subject[] = [
  {
    id: 1,
    code: "CS101",
    name: "Introduction to Computer Science",
    department: "Computer Science",
    description:
      "Fundamental concepts of computer science including algorithms, data structures, problem solving, and an introduction to programming.",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    code: "MATH201",
    name: "Calculus II",
    department: "Mathematics",
    description:
      "Continuation of single-variable calculus: techniques of integration, series, sequences, and an introduction to multivariable topics.",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    code: "BIO150",
    name: "General Biology",
    department: "Biology",
    description:
      "An overview of cellular biology, genetics, evolution, and ecology with laboratory-focused experiments and scientific methods.",
    createdAt: new Date().toISOString(),
  },
];
