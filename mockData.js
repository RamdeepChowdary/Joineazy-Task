export const users = [
  { id: 1, name: "alice", displayName: "Alice", role: "student" },
  { id: 2, name: "bob", displayName: "Bob", role: "student" },
  { id: 3, name: "prof", displayName: "Prof. Smith", role: "admin" }
];

export const initialAssignments = [
  {
    id: 101,
    title: "React Basics",
    description: "Build components and use props/state.",
    due: "2025-10-30",
    driveLink: "",
    creator: "prof",
    submissions: { alice: false, bob: false }
  },
  {
    id: 102,
    title: "Tailwind Mini Project",
    description: "Style a dashboard using Tailwind CSS.",
    due: "2025-11-07",
    driveLink: "",
    creator: "prof",
    submissions: { alice: false, bob: true }
  }
];
