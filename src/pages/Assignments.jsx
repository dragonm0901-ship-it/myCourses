import TopBar from '../components/TopBar';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, FileCode2 } from 'lucide-react';

const ASSIGNMENTS = [
  { id: 1, course: "React & Next.js", title: "Build a Server Components Blog", due: "Tomorrow, 11:59 PM", status: "pending", type: "Code Validation" },
  { id: 2, course: "Scalable APIs", title: "Implement JWT Auth Middleware", due: "Oct 24, 2026", status: "submitted", type: "Pull Request" },
  { id: 3, course: "AI Image Gen", title: "Write a LoRA Fine-Tuning Script", due: "Oct 28, 2026", status: "pending", type: "Jupyter Notebook" },
  { id: 4, course: "Advanced ThreeJS", title: "Render a 3D Interactive Donut", due: "Nov 02, 2026", status: "graded", score: "98/100", type: "Code Sandbox" },
  { id: 5, course: "JavaScript", title: "Build a Real-Time Chat App", due: "Nov 10, 2026", status: "pending", type: "Code Validation" },
  { id: 6, course: "Supabase", title: "Implement Row Level Security", due: "Nov 15, 2026", status: "graded", score: "95/100", type: "SQL Script" },
];

const Assignments = () => {
  const pending = ASSIGNMENTS.filter(a => a.status === 'pending').length;
  const submitted = ASSIGNMENTS.filter(a => a.status === 'submitted').length;
  const graded = ASSIGNMENTS.filter(a => a.status === 'graded').length;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full flex flex-col h-full p-6 lg:p-10"
    >
      <TopBar />
      <h2 className="text-3xl font-bold text-brand-black dark:text-white mb-8">My Assignments</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-[24px] shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-brand-orange flex items-center justify-center text-white"><Clock size={24} /></div>
          <div><p className="text-2xl font-bold text-brand-black dark:text-white">{pending}</p><p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Pending</p></div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-[24px] shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-brand-blue flex items-center justify-center text-white"><FileCode2 size={24} /></div>
          <div><p className="text-2xl font-bold text-brand-black dark:text-white">{submitted}</p><p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Submitted</p></div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-[24px] shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4 hover:shadow-md transition-shadow">
          <div className="w-12 h-12 rounded-xl bg-emerald-600 flex items-center justify-center text-white"><CheckCircle2 size={24} /></div>
          <div><p className="text-2xl font-bold text-brand-black dark:text-white">{graded}</p><p className="text-sm font-semibold text-gray-500 dark:text-gray-400">Graded</p></div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-[32px] p-2 shadow-sm border border-gray-100 dark:border-gray-700 flex-1 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-700 text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
              <th className="p-6 pb-4">Assignment</th>
              <th className="p-6 pb-4">Course</th>
              <th className="p-6 pb-4">Due Date</th>
              <th className="p-6 pb-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {ASSIGNMENTS.map((task) => (
              <tr key={task.id} className="border-b border-gray-50 dark:border-gray-700 hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors last:border-0 group cursor-pointer">
                <td className="p-6">
                  <p className="font-bold text-brand-black dark:text-white text-[15px] group-hover:text-brand-orange transition-colors">{task.title}</p>
                  <p className="text-gray-500 dark:text-gray-400 text-[13px] mt-0.5">{task.type}</p>
                </td>
                <td className="p-6 text-sm font-semibold text-gray-600 dark:text-gray-300">{task.course}</td>
                <td className="p-6 text-sm font-medium text-gray-500 dark:text-gray-400">{task.due}</td>
                <td className="p-6">
                  {task.status === 'pending' && <span className="px-3 py-1 bg-brand-orange text-white rounded-md text-[10px] uppercase tracking-wider font-bold">Pending</span>}
                  {task.status === 'submitted' && <span className="px-3 py-1 bg-brand-blue text-white rounded-md text-[10px] uppercase tracking-wider font-bold">Under Review</span>}
                  {task.status === 'graded' && <span className="px-3 py-1 bg-emerald-600 text-white rounded-md text-[10px] uppercase tracking-wider font-bold">Graded {task.score}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default Assignments;
