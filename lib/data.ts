// ─── Types ────────────────────────────────────────────────────────────────────

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  avatar: string;
  role: "student" | "instructor";
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  instructor: string;
  instructorAvatar: string;
  category: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  lessonCount: number;
  duration: string;
  rating: number;
  students: number;
  price: number;
  isFeatured?: boolean;
}

export interface Lesson {
  id: string;
  courseId: string;
  order: number;
  title: string;
  description: string;
  youtubeId: string;
  duration: string;
  isLocked: boolean;
}

// ─── Mock Users ───────────────────────────────────────────────────────────────

export const MOCK_USERS: User[] = [
  {
    id: "u1",
    name: "Alex Johnson",
    email: "student@tutor.com",
    password: "password123",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    role: "student",
  },
  {
    id: "u2",
    name: "Sarah Chen",
    email: "sarah@tutor.com",
    password: "password123",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    role: "instructor",
  },
];

// ─── Mock Courses ─────────────────────────────────────────────────────────────

export const MOCK_COURSES: Course[] = [
  {
    id: "c1",
    title: "Complete React & Next.js Masterclass",
    description:
      "Master React 19 and Next.js 16 from scratch. Build real-world full-stack applications with Server Components, Server Actions, and more.",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=640&q=80",
    instructor: "Sarah Chen",
    instructorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    category: "Web Development",
    level: "Intermediate",
    lessonCount: 8,
    duration: "12h 30m",
    rating: 4.9,
    students: 8420,
    price: 1299,
    isFeatured: true,
  },
  {
    id: "c2",
    title: "Python for Data Science & Machine Learning",
    description:
      "Learn Python, NumPy, Pandas, Matplotlib, Seaborn, Scikit-Learn, and TensorFlow. Become a data scientist with hands-on projects.",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=640&q=80",
    instructor: "Dr. James Park",
    instructorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
    category: "Data Science",
    level: "Beginner",
    lessonCount: 6,
    duration: "18h 45m",
    rating: 4.8,
    students: 12100,
    price: 1499,
    isFeatured: true,
  },
  {
    id: "c3",
    title: "UI/UX Design Fundamentals with Figma",
    description:
      "Learn the principles of user interface and user experience design. Master Figma to create stunning prototypes and design systems.",
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=640&q=80",
    instructor: "Maya Rodriguez",
    instructorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maya",
    category: "Design",
    level: "Beginner",
    lessonCount: 5,
    duration: "9h 00m",
    rating: 4.7,
    students: 6300,
    price: 999,
  },
  {
    id: "c4",
    title: "Node.js & Express — Backend Engineering",
    description:
      "Build scalable REST APIs and real-time applications with Node.js, Express, MongoDB, and WebSockets. Deploy to cloud platforms.",
    thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=640&q=80",
    instructor: "Tom Walker",
    instructorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Tom",
    category: "Web Development",
    level: "Intermediate",
    lessonCount: 7,
    duration: "14h 20m",
    rating: 4.8,
    students: 9750,
    price: 1399,
  },
  {
    id: "c5",
    title: "Advanced TypeScript: Patterns & Architecture",
    description:
      "Deep dive into TypeScript. Generics, conditional types, decorators, design patterns, and building type-safe libraries.",
    thumbnail: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=640&q=80",
    instructor: "Sarah Chen",
    instructorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    category: "Programming",
    level: "Advanced",
    lessonCount: 5,
    duration: "8h 15m",
    rating: 4.9,
    students: 4200,
    price: 1199,
  },
  {
    id: "c6",
    title: "DevOps & Cloud: Docker, Kubernetes & AWS",
    description:
      "Master containerization, orchestration, and cloud deployment. Build CI/CD pipelines and deploy production-grade applications.",
    thumbnail: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=640&q=80",
    instructor: "Chris Lee",
    instructorAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Chris",
    category: "DevOps",
    level: "Advanced",
    lessonCount: 6,
    duration: "16h 50m",
    rating: 4.7,
    students: 5600,
    price: 1599,
  },
];

// ─── Mock Lessons ─────────────────────────────────────────────────────────────

export const MOCK_LESSONS: Lesson[] = [
  // Course 1 – React & Next.js
  { id: "l1-1", courseId: "c1", order: 1, title: "Introduction to React 19 & RSC", description: "Understand what's new in React 19, Server Components, and how Next.js leverages RSC for blazing-fast apps.", youtubeId: "DgXIy2Tn7mA", duration: "18:24", isLocked: false },
  { id: "l1-2", courseId: "c1", order: 2, title: "Next.js App Router Deep Dive", description: "Explore the file-system based routing, layouts, pages, loading states, and error boundaries in Next.js App Router.", youtubeId: "wm5gMKuwSYk", duration: "24:10", isLocked: false },
  { id: "l1-3", courseId: "c1", order: 3, title: "Server vs Client Components", description: "Learn when to use Server Components vs Client Components and how to compose them effectively.", youtubeId: "jmDuKpv-rME", duration: "21:05", isLocked: false },
  { id: "l1-4", courseId: "c1", order: 4, title: "Data Fetching & Server Actions", description: "Fetch data efficiently with async Server Components and mutate data using Server Actions without an API layer.", youtubeId: "VvRDJGPmV1c", duration: "32:18", isLocked: true },
  { id: "l1-5", courseId: "c1", order: 5, title: "Authentication with NextAuth.js", description: "Implement secure user authentication with sessions, JWTs, OAuth providers, and middleware protection.", youtubeId: "md65iBX5Gxg", duration: "28:44", isLocked: true },
  { id: "l1-6", courseId: "c1", order: 6, title: "Database Integration with Prisma", description: "Connect to a PostgreSQL database using Prisma ORM. Model your schema, run migrations, and query data type-safely.", youtubeId: "RebA5J-rlwg", duration: "35:12", isLocked: true },
  { id: "l1-7", courseId: "c1", order: 7, title: "Deployment to Vercel & Production Tips", description: "Deploy your Next.js app to Vercel, configure environment variables, set up domains, and optimize for production.", youtubeId: "2HBIzEx6IZA", duration: "19:55", isLocked: true },
  { id: "l1-8", courseId: "c1", order: 8, title: "Capstone Project: Full-Stack E-Commerce", description: "Build a complete e-commerce platform with product listings, cart, checkout, payments, and admin dashboard.", youtubeId: "Ef6X0h16T84", duration: "58:37", isLocked: true },

  // Course 2 – Python
  { id: "l2-1", courseId: "c2", order: 1, title: "Python Basics & Environment Setup", description: "Get started with Python: installation, virtual environments, Jupyter Notebooks, and core syntax.", youtubeId: "_uQrJ0TkZlc", duration: "23:15", isLocked: false },
  { id: "l2-2", courseId: "c2", order: 2, title: "NumPy & Array Operations", description: "Master numerical computing in Python with NumPy arrays, broadcasting, and vectorized operations.", youtubeId: "QUT1VHiLmmI", duration: "31:40", isLocked: false },
  { id: "l2-3", courseId: "c2", order: 3, title: "Data Manipulation with Pandas", description: "Clean, transform, and analyse data with Pandas DataFrames and Series.", youtubeId: "PfRxSW6SHQ", duration: "40:22", isLocked: true },
  { id: "l2-4", courseId: "c2", order: 4, title: "Data Visualization with Matplotlib & Seaborn", description: "Create beautiful plots, charts, and statistical visualizations.", youtubeId: "a9UrKTVEeZA", duration: "27:55", isLocked: true },
  { id: "l2-5", courseId: "c2", order: 5, title: "Machine Learning with Scikit-Learn", description: "Build classification, regression, and clustering models. Learn model evaluation and hyperparameter tuning.", youtubeId: "0B5eIE_1vpU", duration: "45:30", isLocked: true },
  { id: "l2-6", courseId: "c2", order: 6, title: "Deep Learning with TensorFlow & Keras", description: "Build neural networks, CNNs, and RNNs. Train models on real datasets and deploy predictions.", youtubeId: "tPYj3fFJGjk", duration: "62:18", isLocked: true },

  // Course 3 – Design
  { id: "l3-1", courseId: "c3", order: 1, title: "Design Principles & Color Theory", description: "Learn fundamental design principles, colour theory, typography, and spacing.", youtubeId: "YqQx75OPRa0", duration: "16:33", isLocked: false },
  { id: "l3-2", courseId: "c3", order: 2, title: "Figma Fundamentals", description: "Navigate Figma, create frames, use auto-layout, and collaborate in real-time.", youtubeId: "FTFaQWZBqQ8", duration: "29:10", isLocked: false },
  { id: "l3-3", courseId: "c3", order: 3, title: "User Research & Wireframing", description: "Conduct user research, create personas, map user journeys, and wireframe solutions.", youtubeId: "qpH7-KFWZRI", duration: "22:48", isLocked: true },
  { id: "l3-4", courseId: "c3", order: 4, title: "Building a Design System", description: "Create reusable components, variables, and a scalable design system in Figma.", youtubeId: "Dtd40cHQQlk", duration: "34:20", isLocked: true },
  { id: "l3-5", courseId: "c3", order: 5, title: "Prototyping & Usability Testing", description: "Build interactive prototypes and run usability tests to validate your designs.", youtubeId: "lTIeZ2ahEkQ", duration: "25:05", isLocked: true },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function getCourseById(id: string): Course | undefined {
  return MOCK_COURSES.find((c) => c.id === id);
}

export function getLessonsByCourseId(courseId: string): Lesson[] {
  return MOCK_LESSONS.filter((l) => l.courseId === courseId).sort(
    (a, b) => a.order - b.order
  );
}

export function getLessonById(id: string): Lesson | undefined {
  return MOCK_LESSONS.find((l) => l.id === id);
}

export function authenticateUser(
  email: string,
  password: string
): User | null {
  return (
    MOCK_USERS.find((u) => u.email === email && u.password === password) ?? null
  );
}

export const CATEGORIES = [
  "All",
  "Web Development",
  "Data Science",
  "Design",
  "Programming",
  "DevOps",
];
