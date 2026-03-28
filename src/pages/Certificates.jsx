import TopBar from '../components/TopBar';
import { motion } from 'framer-motion';
import { Award, Download, ExternalLink, Lock } from 'lucide-react';

const CERTIFICATES = [
  {
    id: 1,
    course: "HTML & CSS: From Zero to Layouts",
    date: "Feb 15, 2026",
    credential: "CF-HTML-2026-0421",
    status: "earned",
    color: "#2D5BFF",
  },
  {
    id: 2,
    course: "JavaScript: The Complete Guide",
    date: "Jan 28, 2026",
    credential: "CF-JS-2026-0339",
    status: "earned",
    color: "#F59E0B",
  },
  {
    id: 3,
    course: "AI Image Generation: Stable Diffusion & DALL·E",
    date: "Mar 10, 2026",
    credential: "CF-AI-2026-0512",
    status: "earned",
    color: "#8B5CF6",
  },
  {
    id: 4,
    course: "React & Next.js: Modern Architectures",
    date: null,
    credential: null,
    status: "in-progress",
    color: "#FF5F38",
    progress: 33,
  },
  {
    id: 5,
    course: "Node.js & Express Backend Mastery",
    date: null,
    credential: null,
    status: "in-progress",
    color: "#1A1A1A",
    progress: 50,
  },
];

const Certificates = () => {
  const earned = CERTIFICATES.filter(c => c.status === 'earned');
  const inProgress = CERTIFICATES.filter(c => c.status === 'in-progress');

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="w-full flex flex-col h-full p-6 lg:p-10"
    >
      <TopBar />

      <div className="flex items-center gap-4 mb-2">
        <h2 className="text-3xl font-bold text-brand-black dark:text-white">Certificates</h2>
        <span className="bg-emerald-600 text-white text-[10px] uppercase tracking-wider font-bold px-3 py-1 rounded-md">{earned.length} earned</span>
      </div>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">Download and share your course completion certificates.</p>

      {/* Earned Certificates */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
        {earned.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white dark:bg-gray-800 rounded-[24px] p-6 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow group"
          >
            {/* Certificate Preview */}
            <div className="rounded-xl p-5 mb-5 relative overflow-hidden" style={{ backgroundColor: cert.color + '12' }}>
              <div className="flex items-center justify-center">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ backgroundColor: cert.color }}>
                  <Award size={28} className="text-white" />
                </div>
              </div>
              <div className="absolute top-2 right-2 w-8 h-8 rounded-full bg-brand-lime flex items-center justify-center">
                <span className="text-[10px] font-black text-brand-black"><svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 5.5L4 7.5L8 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></span>
              </div>
            </div>

            <h4 className="font-bold text-brand-black dark:text-white text-sm line-clamp-2 mb-2">{cert.course}</h4>
            <p className="text-xs text-gray-400 dark:text-gray-500 mb-1">Completed {cert.date}</p>
            <p className="text-[10px] text-gray-400 dark:text-gray-500 font-mono mb-4">{cert.credential}</p>

            <div className="flex gap-2">
              <button className="flex-1 bg-brand-blue dark:bg-brand-orange text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity">
                <Download size={14} /> Download
              </button>
              <button className="w-10 h-10 border border-gray-200 dark:border-gray-600 rounded-xl flex items-center justify-center text-gray-400 hover:text-brand-blue hover:border-brand-blue transition-colors">
                <ExternalLink size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* In Progress */}
      {inProgress.length > 0 && (
        <>
          <h3 className="text-lg font-bold text-brand-black dark:text-white mb-4">In Progress</h3>
          <div className="space-y-3">
            {inProgress.map((cert) => (
              <div key={cert.id} className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: cert.color }}>
                  <Lock size={16} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-brand-black dark:text-white text-sm truncate">{cert.course}</h4>
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex-1 bg-gray-100 dark:bg-gray-700 h-1.5 rounded-full overflow-hidden">
                      <div className="h-full rounded-full bg-brand-orange" style={{ width: `${cert.progress}%` }} />
                    </div>
                    <span className="text-xs text-gray-400 font-medium shrink-0">{cert.progress}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </motion.div>
  );
};

export default Certificates;
