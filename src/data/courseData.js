// Central course data store for Coursify LMS
// All 8 courses with full Beginner → Pro curricula and NPR pricing

export const COURSES = [
  {
    id: 1,
    slug: "html-css-layouts",
    category: "Web Dev",
    title: "HTML & CSS: From Zero to Layouts",
    price: 1499,
    description: "Master the building blocks of the web. Learn semantic HTML5, modern CSS3 techniques including Flexbox, Grid, animations, and responsive design patterns used by top agencies worldwide.",
    color: "#2D5BFF",
    progress: 65,
    totalLessons: 20,
    completedLessons: 13,
    isBookmarked: true,
    rating: 4.8,
    reviews: 234,
    students: 1420,
    instructor: "Sarah Connor",
    instructorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80",
    avatars: [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=100&q=80"
    ],
    sections: [
      {
        level: "Beginner",
        totalTime: "2h 15min",
        lessons: [
          { 
            id: "l1", 
            title: "What is HTML? Document structure basics", 
            time: "12 min",
            quiz: {
              questions: [
                {
                  question: "What does HTML stand for?",
                  options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language"],
                  correctAnswer: 0
                },
                {
                  question: "Which element is the root of an HTML page?",
                  options: ["<body>", "<head>", "<html>", "<title>"],
                  correctAnswer: 2
                }
              ]
            }
          },
          { id: "l2", title: "Tags, elements & attributes explained", time: "18 min" },
          { id: "l3", title: "Building your first webpage from scratch", time: "22 min" },
          { id: "l4", title: "Introduction to CSS selectors & properties", time: "20 min" },
          { id: "l5", title: "The Box Model: margin, padding, border", time: "25 min" }
        ]
      },
      {
        level: "Intermediate",
        totalTime: "3h 05min",
        lessons: [
          { title: "Flexbox deep dive: axis, wrap, alignment", time: "28 min" },
          { title: "CSS Grid: template areas & auto-fit", time: "32 min" },
          { title: "Responsive design with media queries", time: "25 min" },
          { title: "CSS Variables & custom properties", time: "22 min" },
          { title: "Building a responsive portfolio layout", time: "38 min" }
        ]
      },
      {
        level: "Advanced",
        totalTime: "2h 50min",
        lessons: [
          { title: "CSS animations & keyframes mastery", time: "30 min" },
          { title: "Advanced selectors: :has(), :is(), :where()", time: "22 min" },
          { title: "CSS Container Queries in practice", time: "28 min" },
          { title: "Building a CSS-only interactive component", time: "35 min" },
          { title: "Performance: critical CSS & paint optimization", time: "25 min" }
        ]
      },
      {
        level: "Pro",
        totalTime: "2h 30min",
        lessons: [
          { title: "Design systems with CSS architecture (BEM, ITCSS)", time: "30 min" },
          { title: "Tailwind CSS utility-first workflow", time: "28 min" },
          { title: "Building a production landing page", time: "40 min" },
          { title: "Accessibility (a11y) best practices", time: "25 min" },
          { title: "Final project: multi-page responsive site", time: "27 min" }
        ]
      }
    ]
  },
  {
    id: 2,
    slug: "javascript-complete-guide",
    category: "Web Dev",
    title: "JavaScript: The Complete Guide",
    price: 1999,
    description: "A comprehensive journey through JavaScript — from variables and functions to closures, prototypes, async/await, and modern ES2024+ features. Build real projects along the way.",
    color: "#F59E0B",
    progress: 40,
    totalLessons: 32,
    completedLessons: 13,
    isBookmarked: false,
    rating: 4.9,
    reviews: 412,
    students: 2100,
    instructor: "Michael Chen",
    instructorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
    avatars: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
    ],
    sections: [
      {
        level: "Beginner",
        totalTime: "2h 40min",
        lessons: [
          { 
            id: "js1", 
            title: "Variables, types & type coercion", 
            time: "15 min",
            quiz: {
              questions: [
                {
                  question: "Which keyword is used to declare a variable that cannot be reassigned?",
                  options: ["var", "let", "const", "def"],
                  correctAnswer: 2
                },
                {
                  question: "What is the output of typeof null?",
                  options: ["'null'", "'undefined'", "'object'", "'string'"],
                  correctAnswer: 2
                }
              ]
            }
          },
          { id: "js2", title: "Control flow: if/else, switch, loops", time: "20 min" },
          { id: "js3", title: "Functions: declarations, expressions, arrows", time: "22 min" },
          { id: "js4", title: "Arrays & array methods map/filter/reduce", time: "28 min" },
          { id: "js5", title: "Objects, destructuring & spread operator", time: "25 min" },
          { id: "js6", title: "DOM manipulation basics", time: "30 min" }
        ]
      },
      {
        level: "Intermediate",
        totalTime: "3h 30min",
        lessons: [
          { title: "Closures & lexical scope explained", time: "25 min" },
          { title: "Prototypes & the prototype chain", time: "28 min" },
          { title: "ES6 Classes & inheritance patterns", time: "22 min" },
          { title: "Error handling with try/catch/finally", time: "18 min" },
          { title: "Modules: import/export & bundling", time: "25 min" },
          { title: "Event loop, microtasks & macrotasks", time: "32 min" },
          { title: "Building an interactive quiz app", time: "40 min" }
        ]
      },
      {
        level: "Advanced",
        totalTime: "3h 15min",
        lessons: [
          { title: "Promises deep dive & chaining", time: "25 min" },
          { title: "Async/await patterns & error handling", time: "28 min" },
          { title: "Fetch API & REST consumption", time: "22 min" },
          { title: "Web Storage, IndexedDB & Cookies", time: "20 min" },
          { title: "Web Workers & Service Workers intro", time: "30 min" },
          { title: "Building a real-time chat with WebSockets", time: "45 min" }
        ]
      },
      {
        level: "Pro",
        totalTime: "4h 00min",
        lessons: [
          { title: "Design patterns: Observer, Factory, Singleton", time: "35 min" },
          { title: "Functional programming in JS", time: "30 min" },
          { title: "TypeScript essentials for JS developers", time: "40 min" },
          { title: "Testing with Jest & Vitest", time: "35 min" },
          { title: "Performance profiling & optimization", time: "30 min" },
          { title: "Final project: full CRUD task manager", time: "50 min" }
        ]
      }
    ]
  },
  {
    id: 3,
    slug: "react-nextjs-modern",
    category: "Web Dev",
    title: "React & Next.js: Modern Architectures",
    price: 2999,
    description: "Build production-grade React applications with Next.js 14+. Learn Server Components, App Router, streaming SSR, data fetching patterns, and deployment strategies.",
    color: "#FF5F38",
    progress: 33,
    totalLessons: 28,
    completedLessons: 9,
    isBookmarked: true,
    rating: 4.9,
    reviews: 189,
    students: 980,
    instructor: "Samuel Wright",
    instructorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
    avatars: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=100&q=80"
    ],
    sections: [
      {
        level: "Beginner",
        totalTime: "2h 20min",
        lessons: [
          { title: "React fundamentals: JSX & components", time: "20 min" },
          { title: "Props, state & the useState hook", time: "25 min" },
          { title: "useEffect & component lifecycle", time: "22 min" },
          { title: "Handling events & conditional rendering", time: "18 min" },
          { title: "Lists, keys & forms in React", time: "25 min" }
        ]
      },
      {
        level: "Intermediate",
        totalTime: "3h 10min",
        lessons: [
          { title: "useRef, useMemo & useCallback", time: "28 min" },
          { title: "Context API & global state patterns", time: "25 min" },
          { title: "React Router v7 deep dive", time: "30 min" },
          { title: "Custom hooks & logic extraction", time: "25 min" },
          { title: "Introduction to Next.js App Router", time: "22 min" },
          { title: "File-based routing & layouts", time: "30 min" }
        ]
      },
      {
        level: "Advanced",
        totalTime: "3h 45min",
        lessons: [
          { title: "Server Components vs Client Components", time: "30 min" },
          { title: "Data fetching: server actions & mutations", time: "35 min" },
          { title: "Streaming SSR & Suspense boundaries", time: "28 min" },
          { title: "Authentication with NextAuth.js", time: "40 min" },
          { title: "Middleware & edge functions", time: "25 min" },
          { title: "Image optimization & metadata API", time: "27 min" }
        ]
      },
      {
        level: "Pro",
        totalTime: "4h 20min",
        lessons: [
          { title: "State management: Zustand vs Jotai vs Redux", time: "35 min" },
          { title: "Testing React apps with Testing Library", time: "30 min" },
          { title: "Deploying to Vercel & edge networks", time: "25 min" },
          { title: "ISR, PPR & caching strategies", time: "35 min" },
          { title: "Monorepo architecture with Turborepo", time: "30 min" },
          { title: "Final project: full-stack SaaS dashboard", time: "65 min" }
        ]
      }
    ]
  },
  {
    id: 4,
    slug: "threejs-webgl",
    category: "Design",
    title: "Advanced ThreeJS & WebGL",
    price: 3499,
    description: "Create stunning 3D web experiences. Learn geometry, materials, lighting, shaders, physics simulations, and how to build interactive product configurators and creative portfolios.",
    color: "#C5FF41",
    progress: 15,
    totalLessons: 24,
    completedLessons: 4,
    isBookmarked: false,
    rating: 4.7,
    reviews: 98,
    students: 560,
    instructor: "Diego Martinez",
    instructorAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80",
    avatars: [
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80"
    ],
    sections: [
      {
        level: "Beginner",
        totalTime: "2h 00min",
        lessons: [
          { title: "Setting up a ThreeJS scene, camera & renderer", time: "18 min" },
          { title: "Geometry primitives: Box, Sphere, Plane", time: "20 min" },
          { title: "Materials & textures fundamentals", time: "25 min" },
          { title: "Lighting: Ambient, Directional, Point", time: "22 min" },
          { title: "OrbitControls & camera animation", time: "15 min" }
        ]
      },
      {
        level: "Intermediate",
        totalTime: "2h 45min",
        lessons: [
          { title: "Loading 3D models (GLTF/GLB)", time: "28 min" },
          { title: "Raycasting & mouse interaction", time: "25 min" },
          { title: "Custom geometries & BufferGeometry API", time: "30 min" },
          { title: "Environment maps & HDR lighting", time: "22 min" },
          { title: "Post-processing effects pipeline", time: "30 min" }
        ]
      },
      {
        level: "Advanced",
        totalTime: "3h 15min",
        lessons: [
          { title: "GLSL shader fundamentals: vertex & fragment", time: "35 min" },
          { title: "Custom ShaderMaterial & uniforms", time: "30 min" },
          { title: "Physics with Cannon.js / Rapier", time: "35 min" },
          { title: "Particle systems & instanced meshes", time: "28 min" },
          { title: "React Three Fiber integration", time: "27 min" }
        ]
      },
      {
        level: "Pro",
        totalTime: "3h 30min",
        lessons: [
          { title: "Building an interactive product configurator", time: "45 min" },
          { title: "Scroll-based 3D animations with GSAP", time: "35 min" },
          { title: "Performance: LOD, frustum culling, draw calls", time: "30 min" },
          { title: "Final project: 3D creative portfolio", time: "60 min" }
        ]
      }
    ]
  },
  {
    id: 5,
    slug: "nodejs-express-backend",
    category: "Backend",
    title: "Node.js & Express Backend Mastery",
    price: 2499,
    description: "Build robust, scalable server-side applications with Node.js and Express. Cover RESTful APIs, authentication, database integration, file uploads, and production deployment.",
    color: "#1A1A1A",
    progress: 50,
    totalLessons: 26,
    completedLessons: 13,
    isBookmarked: false,
    rating: 4.8,
    reviews: 267,
    students: 1350,
    instructor: "Priya Kapoor",
    instructorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    avatars: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=100&q=80"
    ],
    sections: [
      {
        level: "Beginner",
        totalTime: "2h 10min",
        lessons: [
          { title: "Node.js runtime & the event loop", time: "20 min" },
          { title: "Core modules: fs, path, http", time: "22 min" },
          { title: "Setting up Express & first routes", time: "18 min" },
          { title: "Middleware explained: built-in & custom", time: "25 min" },
          { title: "Request parsing: body, params, query", time: "15 min" }
        ]
      },
      {
        level: "Intermediate",
        totalTime: "3h 00min",
        lessons: [
          { title: "RESTful API design principles", time: "25 min" },
          { title: "MongoDB & Mongoose ORM patterns", time: "30 min" },
          { title: "Input validation with Zod", time: "22 min" },
          { title: "Error handling & async middleware", time: "25 min" },
          { title: "File uploads with Multer", time: "20 min" },
          { title: "Building a CRUD API for a blog", time: "38 min" }
        ]
      },
      {
        level: "Advanced",
        totalTime: "3h 20min",
        lessons: [
          { title: "JWT authentication & refresh tokens", time: "35 min" },
          { title: "Role-based access control (RBAC)", time: "25 min" },
          { title: "Rate limiting & security hardening (Helmet)", time: "22 min" },
          { title: "Pagination, filtering & sorting", time: "28 min" },
          { title: "Redis caching layer integration", time: "30 min" },
          { title: "WebSocket real-time events with Socket.io", time: "30 min" }
        ]
      },
      {
        level: "Pro",
        totalTime: "3h 45min",
        lessons: [
          { title: "Testing APIs with Supertest & Jest", time: "35 min" },
          { title: "Docker containerization for Node apps", time: "30 min" },
          { title: "CI/CD pipelines with GitHub Actions", time: "28 min" },
          { title: "Logging & monitoring with Winston + PM2", time: "25 min" },
          { title: "Final project: production REST API deployed", time: "55 min" }
        ]
      }
    ]
  },
  {
    id: 6,
    slug: "supabase-fullstack",
    category: "Backend",
    title: "Supabase: Realtime Full-Stack Apps",
    price: 2499,
    description: "Harness the power of Supabase — the open-source Firebase alternative. Learn PostgreSQL, Row Level Security, real-time subscriptions, edge functions, and storage.",
    color: "#10B981",
    progress: 20,
    totalLessons: 22,
    completedLessons: 4,
    isBookmarked: true,
    rating: 4.6,
    reviews: 142,
    students: 780,
    instructor: "Michael Chen",
    instructorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
    avatars: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"
    ],
    sections: [
      {
        level: "Beginner",
        totalTime: "1h 50min",
        lessons: [
          { title: "What is Supabase? Architecture overview", time: "15 min" },
          { title: "Setting up a project & the dashboard", time: "18 min" },
          { title: "Tables, schemas & the SQL editor", time: "22 min" },
          { title: "CRUD operations with Supabase client", time: "25 min" },
          { title: "Supabase Auth: email/password signup", time: "20 min" }
        ]
      },
      {
        level: "Intermediate",
        totalTime: "2h 30min",
        lessons: [
          { title: "Row Level Security (RLS) policies", time: "28 min" },
          { title: "Foreign keys & relationships", time: "22 min" },
          { title: "Real-time subscriptions & channels", time: "30 min" },
          { title: "Storage: file uploads & transformations", time: "25 min" },
          { title: "OAuth providers: Google, GitHub, Discord", time: "25 min" }
        ]
      },
      {
        level: "Advanced",
        totalTime: "2h 45min",
        lessons: [
          { title: "Edge Functions with Deno runtime", time: "30 min" },
          { title: "Database functions & triggers", time: "28 min" },
          { title: "Full-text search with tsvector", time: "25 min" },
          { title: "Supabase + Next.js SSR integration", time: "35 min" },
          { title: "Database migrations & branching", time: "27 min" }
        ]
      },
      {
        level: "Pro",
        totalTime: "3h 00min",
        lessons: [
          { title: "Building a multi-tenant SaaS with RLS", time: "45 min" },
          { title: "Stripe integration for payments", time: "35 min" },
          { title: "Performance: indexes, explain analyze", time: "25 min" },
          { title: "Self-hosting Supabase with Docker", time: "30 min" },
          { title: "Final project: real-time chat application", time: "45 min" }
        ]
      }
    ]
  },
  {
    id: 7,
    slug: "ai-image-generation",
    category: "AI",
    title: "AI Image Generation: Stable Diffusion & DALL·E",
    price: 3999,
    description: "Learn to generate, edit, and fine-tune AI images. Cover Stable Diffusion, DALL·E 3, ComfyUI workflows, LoRA training, ControlNet, and building AI-powered image tools.",
    color: "#8B5CF6",
    progress: 81,
    totalLessons: 20,
    completedLessons: 16,
    isBookmarked: false,
    rating: 4.9,
    reviews: 320,
    students: 1800,
    instructor: "Diego Martinez",
    instructorAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80",
    avatars: [
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80"
    ],
    sections: [
      {
        level: "Beginner",
        totalTime: "1h 45min",
        lessons: [
          { title: "How AI image generation works: diffusion models", time: "18 min" },
          { title: "Prompt engineering fundamentals", time: "22 min" },
          { title: "Using DALL·E 3 via OpenAI API", time: "20 min" },
          { title: "Stable Diffusion: local setup & WebUI", time: "25 min" },
          { title: "Negative prompts & quality parameters", time: "20 min" }
        ]
      },
      {
        level: "Intermediate",
        totalTime: "2h 20min",
        lessons: [
          { title: "Img2img: editing & style transfer", time: "25 min" },
          { title: "Inpainting & outpainting techniques", time: "28 min" },
          { title: "ControlNet for precise composition", time: "30 min" },
          { title: "Upscaling with Real-ESRGAN", time: "22 min" },
          { title: "ComfyUI: node-based workflows", time: "35 min" }
        ]
      },
      {
        level: "Advanced",
        totalTime: "2h 40min",
        lessons: [
          { title: "Training custom LoRA models", time: "40 min" },
          { title: "DreamBooth fine-tuning explained", time: "35 min" },
          { title: "Textual Inversion embeddings", time: "25 min" },
          { title: "SDXL vs SD 1.5 vs Flux architecture", time: "30 min" },
          { title: "Batch processing & automation scripts", time: "30 min" }
        ]
      },
      {
        level: "Pro",
        totalTime: "2h 50min",
        lessons: [
          { title: "Building an AI image SaaS with Replicate API", time: "45 min" },
          { title: "Commercial licensing & ethical AI art", time: "20 min" },
          { title: "Optimizing inference: fp16, xformers, TensorRT", time: "30 min" },
          { title: "Hosting models on RunPod / Modal", time: "25 min" },
          { title: "Final project: custom AI art generator web app", time: "50 min" }
        ]
      }
    ]
  },
  {
    id: 8,
    slug: "ai-video-llm",
    category: "AI",
    title: "AI Video Generation & LLM Fine-Tuning",
    price: 4499,
    description: "Explore the cutting edge of AI: generate videos with Runway, Pika & Sora, fine-tune large language models, build RAG pipelines, and deploy AI agents for production use.",
    color: "#EC4899",
    progress: 10,
    totalLessons: 24,
    completedLessons: 2,
    isBookmarked: false,
    rating: 4.8,
    reviews: 156,
    students: 920,
    instructor: "Samuel Wright",
    instructorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
    avatars: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=100&q=80"
    ],
    sections: [
      {
        level: "Beginner",
        totalTime: "2h 00min",
        lessons: [
          { title: "Introduction to generative AI landscape", time: "18 min" },
          { title: "Text-to-video: Runway Gen-3, Pika Labs", time: "25 min" },
          { title: "Image-to-video & motion transfer", time: "22 min" },
          { title: "LLM fundamentals: transformers & attention", time: "28 min" },
          { title: "Using OpenAI, Claude & open-source LLMs", time: "27 min" }
        ]
      },
      {
        level: "Intermediate",
        totalTime: "2h 45min",
        lessons: [
          { title: "Prompt engineering for LLMs: CoT, few-shot", time: "25 min" },
          { title: "Building chatbots with LangChain", time: "30 min" },
          { title: "RAG: Retrieval Augmented Generation", time: "35 min" },
          { title: "Vector databases: Pinecone, Chroma, Weaviate", time: "28 min" },
          { title: "Video editing with AI: lip sync & face swap", time: "27 min" }
        ]
      },
      {
        level: "Advanced",
        totalTime: "3h 20min",
        lessons: [
          { title: "Fine-tuning LLMs with LoRA & QLoRA", time: "40 min" },
          { title: "Dataset preparation & cleaning for LLMs", time: "30 min" },
          { title: "Evaluating LLM outputs (BLEU, ROUGE, human)", time: "25 min" },
          { title: "AI agents: tool use & function calling", time: "35 min" },
          { title: "Multi-modal AI: text + image + video", time: "30 min" },
          { title: "Sora & next-gen video architectures", time: "20 min" }
        ]
      },
      {
        level: "Pro",
        totalTime: "3h 30min",
        lessons: [
          { title: "Deploying LLMs with vLLM & TGI", time: "35 min" },
          { title: "Building production AI pipelines", time: "40 min" },
          { title: "Cost optimization: quantization & distillation", time: "28 min" },
          { title: "AI safety, alignment & responsible deployment", time: "22 min" },
          { title: "Final project: AI video generation SaaS", time: "65 min" }
        ]
      }
    ]
  }
];

// Helper: format price in NPR
/** @param {number} price */
export const formatNPR = (price) => `रू ${price.toLocaleString('en-NP')}`;

// Helper: get unique categories
export const getCategories = () => {
  const cats = [...new Set(COURSES.map(c => c.category))];
  return ["All", ...cats];
};

// Helper: search courses
/** @param {string} query */
export const searchCourses = (query) => {
  const q = query.toLowerCase().trim();
  if (!q) return COURSES;
  return COURSES.filter(c =>
    c.title.toLowerCase().includes(q) ||
    c.category.toLowerCase().includes(q) ||
    c.description.toLowerCase().includes(q) ||
    c.instructor.toLowerCase().includes(q)
  );
};

// --- Massive Quiz Generator ---
const generateMassiveQuiz = (courseTitle) => {
  const massiveQuestions = [];
  for (let i = 1; i <= 250; i++) {
    massiveQuestions.push({
      question: `Advanced analytical question #${i}: Evaluate the structural impact within ${courseTitle}?`,
      options: [
        `Optimal methodological approach demonstrating best practices within ${courseTitle}`,
        `Frequent edge-case scenario requiring fallback logic`,
        `Deprecated syntax leading to potential runtime errors`,
        `Theoretical construct typically reserved for subsequent frameworks`
      ],
      correctAnswer: i % 4
    });
  }
  return massiveQuestions;
};

// Inject massive quizzes into each course
COURSES.forEach(course => {
  if (course.sections && course.sections.length > 0 && course.sections[0].lessons.length > 0) {
    let quizLesson = course.sections[0].lessons[0];
    if (!quizLesson.quiz) {
      quizLesson.quiz = { questions: [] };
    }
    quizLesson.quiz.questions = [
      ...quizLesson.quiz.questions,
      ...generateMassiveQuiz(course.title)
    ];
  }
});

// Helper: filter by category
/** @param {string} category */
export const filterByCategory = (category) => {
  if (category === "All") return COURSES;
  return COURSES.filter(c => c.category === category);
};
