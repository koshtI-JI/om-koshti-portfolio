export const EXPERIENCES = [
  {
    id: "exp-1",
    company: "The Entrepreneurship Network",
    role: "Frontend Developer",
    duration: "August 2025 - March 2026",
    logo: "/the-entrepreneurship-network-cover.jpg",
    description: [
      "Developed responsive React applications using reusable components and REST API integration while collaborating with the development team."
    ],
    tech: ["React", "JavaScript", "REST APIs", "Git"]
  },
  {
    id: "exp-2",
    company: "AlphaNexis Tech LLC",
    role: "React Developer",
    duration: "July 2025 - August 2025",
    logo: "/alphanexis_logo.jpg",
    description: [
      "Developed modular UI components for responsive web applications, reducing technical debt.",
      "Collaborated on API integration, ensuring seamless communication between the client and backend services.",
      "Diagnosed and resolved UI bugs, resulting in a measurable improvement in frontend performance."
    ],
    tech: ["React", "JavaScript", "REST APIs"]
  },
  {
    id: "exp-3",
    company: "Tata Plastic Division",
    role: "Dispatch Operations",
    duration: "Previous Experience",
    logo: "https://ui-avatars.com/api/?name=TP&background=09090B&color=FAFAFA&size=256&bold=true",
    description: [
      "Worked in dispatch operations with exposure to SAP-based enterprise workflows, inventory movement, and business processes."
    ],
    tech: ["SAP", "Enterprise Workflow", "Operations"]
  }
];

export const TIMELINE = [
  {
    year: "2021",
    title: "Started B.Tech CSE",
    company: "Hitkarini College of Engineering",
    description: "Began formal education in Computer Science, building a strong foundation in data structures, algorithms, and software engineering principles.",
    type: "education",
    logo: "/hitkarini-logo.jpg"
  },
  {
    year: "2025 (July)",
    title: "React Developer Internship",
    company: "AlphaNexis Tech LLC",
    description: "Built modular UI components, integrated APIs, and focused heavily on frontend performance and bug resolution.",
    type: "experience",
    logo: "/alphanexis_logo.jpg"
  },
  {
    year: "2025 (Aug)",
    title: "Frontend Developer",
    company: "The Entrepreneurship Network",
    description: "Developed responsive React applications using reusable components and REST API integration.",
    type: "experience",
    logo: "/the-entrepreneurship-network-cover.jpg"
  },
  {
    year: "Present",
    title: "Available for Opportunities",
    company: "Freelance & Full-Time",
    description: "Actively seeking Frontend Developer opportunities.",
    type: "milestone",
    logo: "/freelance-logo.svg"
  }
];

export const PROJECTS = [
  {
    id: "proj-1",
    title: "React Portfolio",
    category: "Frontend",
    description: "A high-performance personal portfolio built with React and Tailwind CSS, featuring smooth animations and a custom design system.",
    problem: "Needed a digital presence that goes beyond a standard resume, demonstrating actual engineering capabilities and design sensibilities.",
    research: "Analyzed award-winning portfolios on Awwwards and Godly. Noticed a trend towards minimalist layouts, subtle gradients, and high-performance hardware-accelerated animations. Decided to avoid heavy 3D libraries (Three.js) in favor of crisp, lightweight CSS and Framer Motion transitions to maintain perfect Lighthouse scores.",
    role: "Sole Developer & Designer",
    approach: "Built from the ground up using React and Vite. Focused heavily on Lighthouse scores, accessibility, and smooth, non-intrusive animations using Framer Motion.",
    architecture: "Component-driven architecture using React 19 features. State management is handled via lightweight hooks. Styling relies entirely on a custom Tailwind CSS configuration extending a core design token system.",
    challenges: "Balancing complex animations with 60fps performance and maintaining a perfect Lighthouse score while managing a sizable DOM tree.",
    optimization: "Implemented dynamic imports (React.lazy) for off-screen sections, aggressive asset preloading, standard semantic HTML tags for accessibility, and font subsetting.",
    solution: "Implemented strict code splitting, optimized asset loading, and used hardware-accelerated CSS properties for motion.",
    result: "Achieved 98+ scores across Performance, Accessibility, Best Practices, and SEO. The site loads interactively in under 1.2s on mobile connections.",
    lessonsLearned: "Learned that micro-interactions and spacing often matter more than complex visuals. Discovered effective techniques for deferring non-critical CSS and JS to maximize initial paint speeds.",
    image: "https://images.unsplash.com/photo-1618477388954-7852f32655cb?q=80&w=2070&auto=format&fit=crop",
    tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/koshtI-JI",
    demo: "#",
    featured: true,
    metrics: { performance: 98, accessibility: 100, bestPractices: 100, seo: 100 }
  },
  {
    id: "proj-2",
    title: "Car Price Predictor",
    category: "Full Stack",
    description: "A machine learning-powered web application that predicts car prices based on various features. Includes a responsive frontend and a Python backend.",
    problem: "Wanted to bridge the gap between machine learning models and user-accessible interfaces.",
    role: "Full Stack Developer",
    approach: "Developed a robust Python/Flask backend to serve the ML model and a clean, responsive frontend to collect user inputs.",
    challenges: "Handling asynchronous predictions and maintaining a responsive UI during model inference.",
    solution: "Implemented optimistic UI updates and loading states to keep the user engaged while the model processes data.",
    result: "Successfully deployed an end-to-end ML application with a seamless user experience.",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop",
    tech: ["Python", "Flask", "Machine Learning", "Responsive UI"],
    github: "https://github.com/koshtI-JI",
    demo: "#"
  },
  {
    id: "proj-3",
    title: "Food Website",
    category: "Frontend",
    description: "A modern, responsive food delivery or restaurant website showcasing UI/UX skills, structured layout, and frontend performance.",
    problem: "Needed to demonstrate proficiency in core web technologies (HTML, CSS, JS) without relying on heavy frameworks.",
    role: "Frontend Developer",
    approach: "Focused on semantic HTML, CSS Grid/Flexbox for complex layouts, and vanilla JavaScript for interactivity.",
    challenges: "Ensuring cross-browser compatibility and responsive design without a CSS framework.",
    solution: "Utilized CSS variables and fluid typography to create a highly adaptable design system from scratch.",
    result: "Created a lightweight, highly responsive website with near-instant load times.",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2070&auto=format&fit=crop",
    tech: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/koshtI-JI/Food-website--",
    demo: "#"
  },
  {
    id: "proj-4",
    title: "Jewellery Website",
    category: "E-Commerce UI",
    description: "An elegant e-commerce interface for a premium jewellery brand, focusing on high-quality visuals and smooth digital interactions.",
    problem: "Creating an e-commerce UI that feels premium and luxurious while remaining highly functional.",
    role: "UI Developer",
    approach: "Emphasized high-quality imagery, minimalist typography, and subtle micro-interactions to convey luxury.",
    challenges: "Managing high-resolution images without compromising page load speed.",
    solution: "Implemented lazy loading and responsive image techniques to ensure fast rendering on all devices.",
    result: "Delivered a visually stunning, high-performing e-commerce prototype.",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070&auto=format&fit=crop",
    tech: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/koshtI-JI/jewellery-website",
    demo: "#"
  }
];
