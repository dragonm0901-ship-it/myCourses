import { motion } from 'framer-motion';
import { Flame, Clock, Award, BookOpen } from 'lucide-react';

const stats = [
  { label: "Hours Studied", value: "47.5", icon: Clock, color: "bg-brand-blue", delta: "+3.2 this week" },
  { label: "Day Streak", value: "12", icon: Flame, color: "bg-brand-orange", delta: "Best: 21 days" },
  { label: "Courses Active", value: "5", icon: BookOpen, color: "bg-emerald-500", delta: "2 near completion" },
  { label: "Certificates", value: "3", icon: Award, color: "bg-purple-500", delta: "1 pending review" },
];

const StatsOverview = () => {
  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-brand-black dark:text-white mb-5">Your Learning Stats</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.4 }}
              className="bg-white dark:bg-gray-800 rounded-[24px] p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow"
            >
              <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center text-white mb-4`}>
                <Icon size={20} />
              </div>
              <motion.p
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ delay: idx * 0.1 + 0.2, type: "spring", stiffness: 200 }}
                className="text-3xl font-black text-brand-black dark:text-white"
              >
                {stat.value}
              </motion.p>
              <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 mt-1">{stat.label}</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">{stat.delta}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default StatsOverview;
