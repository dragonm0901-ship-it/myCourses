import TopBar from '../components/TopBar';
import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, Clock, Flame, Target, BookOpen } from 'lucide-react';


const weekData = [
  { day: 'Mon', hours: 2.5, lessons: 4 },
  { day: 'Tue', hours: 1.8, lessons: 3 },
  { day: 'Wed', hours: 3.2, lessons: 5 },
  { day: 'Thu', hours: 0.5, lessons: 1 },
  { day: 'Fri', hours: 2.0, lessons: 3 },
  { day: 'Sat', hours: 4.1, lessons: 7 },
  { day: 'Sun', hours: 1.2, lessons: 2 },
];

const skills = [
  { name: 'React', level: 82 },
  { name: 'CSS', level: 90 },
  { name: 'JavaScript', level: 75 },
  { name: 'Node.js', level: 60 },
  { name: 'AI/ML', level: 45 },
  { name: 'ThreeJS', level: 30 },
];

const Analytics = () => {
  const maxHours = Math.max(...weekData.map(d => d.hours));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full flex flex-col h-full p-6 lg:p-10"
    >
      <TopBar />

      <h2 className="text-3xl font-bold text-brand-black dark:text-white mb-2">Learning Analytics</h2>
      <p className="text-gray-500 dark:text-gray-400 text-sm mb-8">Track your progress and identify areas for improvement.</p>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Hours", value: "47.5h", icon: Clock, color: "bg-brand-blue" },
          { label: "Day Streak", value: "12 days", icon: Flame, color: "bg-brand-orange" },
          { label: "Completion Rate", value: "68%", icon: Target, color: "bg-emerald-500" },
          { label: "Courses Active", value: "5", icon: BookOpen, color: "bg-purple-500" },
        ].map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.08 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700"
            >
              <div className={`w-9 h-9 ${stat.color} rounded-lg flex items-center justify-center text-white mb-3`}>
                <Icon size={18} />
              </div>
              <p className="text-2xl font-black text-brand-black dark:text-white">{stat.value}</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 font-medium mt-1">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Activity Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-[28px] p-7 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-brand-black dark:text-white flex items-center gap-2">
              <BarChart3 size={18} className="text-brand-blue" /> Weekly Activity
            </h3>
            <span className="text-xs text-gray-400 font-medium">This week</span>
          </div>
          <div className="flex items-end gap-3 h-40">
            {weekData.map((d, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(d.hours / maxHours) * 100}%` }}
                  transition={{ delay: idx * 0.08, duration: 0.5, ease: "easeOut" }}
                  className={`w-full rounded-xl min-h-[8px] ${
                    d.hours === maxHours ? 'bg-brand-orange' : 'bg-brand-blue/20 dark:bg-brand-blue/30'
                  }`}
                />
                <span className="text-[10px] text-gray-400 font-medium">{d.day}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-gray-50 dark:border-gray-700 flex justify-between text-xs text-gray-400">
            <span>Total: {weekData.reduce((a, d) => a + d.hours, 0).toFixed(1)}h</span>
            <span>{weekData.reduce((a, d) => a + d.lessons, 0)} lessons completed</span>
          </div>
        </div>

        {/* Skill Breakdown */}
        <div className="bg-white dark:bg-gray-800 rounded-[28px] p-7 shadow-sm border border-gray-100 dark:border-gray-700">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-brand-black dark:text-white flex items-center gap-2">
              <TrendingUp size={18} className="text-emerald-500" /> Skill Breakdown
            </h3>
          </div>
          <div className="space-y-4">
            {skills.map((skill, idx) => (
              <div key={skill.name}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-semibold text-brand-black dark:text-white">{skill.name}</span>
                  <span className="text-gray-400 font-medium">{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ delay: idx * 0.1, duration: 0.8, ease: "easeOut" }}
                    className={`h-full rounded-full ${
                      skill.level >= 80 ? 'bg-emerald-500' :
                      skill.level >= 50 ? 'bg-brand-blue' :
                      'bg-brand-orange'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Analytics;
