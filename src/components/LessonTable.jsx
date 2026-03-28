import { useState } from 'react';
import { motion } from 'framer-motion';

const lessons = [
  {
    id: 1,
    title: "Introduction to HTML/CSS Layouts",
    subtitle: "Foundations of responsive design",
    teacher: "Sarah Connor",
    teacherAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
    duration: "20 min",
    codeSnippet: "display: grid;\ngrid-template-columns: 1fr;"
  },
  {
    id: 2,
    title: "Building Real-time Apps with Supabase",
    subtitle: "Understanding channels and websockets",
    teacher: "Michael Chen",
    teacherAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
    duration: "25 min",
    codeSnippet: "supabase.channel('room_1')\n  .on('broadcast', ...)"
  },
  {
    id: 3,
    title: "Express.js Middleware Deep Dive",
    subtitle: "Handling requests and auth efficiently",
    teacher: "Priya Kapoor",
    teacherAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    duration: "22 min",
    codeSnippet: "app.use((req, res, next) => {\n  console.log(req.url);\n  next();\n});"
  },
  {
    id: 4,
    title: "React Server Components",
    subtitle: "The future of server-side rendering",
    teacher: "Samuel Wright",
    teacherAvatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=100&q=80",
    duration: "28 min",
    codeSnippet: "export default async function Page() {\n  const data = await fetch();\n}"
  },
  {
    id: 5,
    title: "Introduction to Stable Diffusion",
    subtitle: "Generating images via AI prompts",
    teacher: "Diego Martinez",
    teacherAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
    duration: "18 min",
    codeSnippet: "import replicate from 'replicate';\nconst output = await model.run();"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

const LessonTable = () => {
  const [hoveredId, setHoveredId] = useState(/** @type {number | null} */ (null));

  return (
    <div className="w-full bg-white rounded-[32px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-brand-black">My next lessons</h2>
        <button className="text-brand-orange text-sm font-medium hover:underline">View all lessons</button>
      </div>

      <div className="w-full overflow-hidden relative">
        {/* Table Header */}
        <div className="grid grid-cols-12 text-xs font-semibold text-gray-400 uppercase tracking-wider pb-4 border-b border-gray-100">
          <div className="col-span-7 md:col-span-7 pl-4">Lesson</div>
          <div className="col-span-3 md:col-span-3">Teacher</div>
          <div className="col-span-2 md:col-span-2 text-right pr-4">Duration</div>
        </div>

        {/* Table Body */}
        <motion.div 
          className="flex flex-col relative"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {lessons.map((lesson) => (
            <motion.div
              key={lesson.id}
              variants={/** @type {any} */ (itemVariants)}
              onHoverStart={() => setHoveredId(lesson.id)}
              onHoverEnd={() => setHoveredId(null)}
              className="grid grid-cols-12 items-center py-4 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors relative group cursor-pointer rounded-2xl overflow-hidden"
            >
              {/* Background Code Preview on Hover */}
              <div 
                className={`absolute inset-0 z-0 flex items-center justify-end pr-32 pointer-events-none transition-opacity duration-500 ease-out font-mono text-[10px] text-brand-blue/10 whitespace-pre ${
                  hoveredId === lesson.id ? 'opacity-100' : 'opacity-0'
                }`}
              >
                {lesson.codeSnippet}
              </div>

              {/* Content */}
              <div className="col-span-12 sm:col-span-7 pl-4 z-10">
                <p className="font-bold text-brand-black text-[15px]">{lesson.title}</p>
                <p className="text-gray-500 text-[13px] mt-0.5">{lesson.subtitle}</p>
              </div>
              
              <div className="col-span-8 sm:col-span-3 flex items-center gap-3 z-10 pl-4 sm:pl-0 mt-3 sm:mt-0">
                <img src={lesson.teacherAvatar} alt={lesson.teacher} className="w-8 h-8 rounded-full object-cover" />
                <span className="text-sm font-medium text-brand-black">{lesson.teacher}</span>
              </div>
              
              <div className="col-span-4 sm:col-span-2 text-right pr-4 z-10 mt-3 sm:mt-0">
                <span className="text-sm font-medium text-gray-600">{lesson.duration}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default LessonTable;
