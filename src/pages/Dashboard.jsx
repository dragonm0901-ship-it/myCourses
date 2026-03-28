import { useState, useEffect } from 'react';
import TopBar from '../components/TopBar';
import CourseCard from '../components/CourseCard';
import StatsOverview from '../components/StatsOverview';
import { motion } from 'framer-motion';
import { formatNPR } from '../data/courseData';
import { Link } from 'react-router-dom';
import { Search, Bell, Filter, Grid, List as ListIcon, Star, Clock, Users, Play, ArrowRight, Zap, Trophy, Target, Sparkles, BookOpen, GraduationCap } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { dataService } from '../lib/dataService';

const Dashboard = () => {
  const { user } = useAuth();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState('');
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      const data = await dataService.getCourses();
      setCourses(data);
      setLoading(false);
    };
    fetchCourses();
  }, []);

  const categories = ['All', ...new Set(courses.map(c => c.category))];

  const filteredCourses = courses.filter(course => {
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-brand-surface dark:bg-gray-950">
        <div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      {/* Gradient Mesh Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-brand-surface dark:bg-gray-950 transition-all duration-500" />
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-brand-orange/[0.07] dark:hidden blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-brand-blue/[0.06] dark:hidden blur-[100px]" />
        <div className="absolute top-[40%] left-[30%] w-[400px] h-[400px] rounded-full bg-brand-lime/[0.05] dark:hidden blur-[100px]" />
      </div>

      <div className="p-0 sm:p-6 lg:p-10">
        <TopBar />

        <div className="flex flex-col xl:flex-row gap-8 mt-2 items-start pb-10 px-4 sm:px-0">
          
          {/* Left Column */}
          <div className="flex-1 w-full space-y-8">
            {/* Welcome Banner */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-brand-blue via-[#4169FF] to-[#1a3fd4] rounded-[28px] p-7 text-white relative overflow-hidden shadow-lg shadow-brand-blue/20"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-[60px]" />
              <div className="absolute bottom-0 left-[-20px] w-32 h-32 bg-brand-lime/15 rounded-full blur-[50px]" />
              <div className="relative z-10">
                <span className="text-xs font-bold text-white/80 uppercase tracking-wider mb-2 block">
                  {user ? `Welcome back, ${user?.user_metadata?.full_name || 'Student'}` : 'Welcome to myCourses'}
                </span>
                <h2 className="text-2xl font-black mb-1">
                  {user ? 'Continue your learning journey' : 'Start your coding career today'}
                </h2>
                <p className="text-white/60 text-sm">
                  {user 
                    ? "You've completed 47.5 hours this month. Keep the streak going!" 
                    : "Join 50,000+ students learning world-class development."}
                </p>
              </div>
            </motion.div>

            {/* Header Row */}
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 w-full overflow-hidden">
              <h2 className="text-2xl sm:text-3xl font-bold text-brand-black dark:text-white shrink-0">My courses</h2>
              <div className="flex gap-2 w-full overflow-x-auto hide-scrollbar pb-1">
                {categories.map((cat) => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border max-h-[38px] ${
                      activeCategory === cat 
                      ? 'border-brand-blue text-brand-blue dark:border-brand-orange dark:text-brand-orange bg-transparent shadow-none' 
                      : 'border-transparent bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:border-gray-300 hover:text-brand-black dark:hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredCourses.slice(0, 4).map((course) => (
                <CourseCard key={course.id} {...course} />
              ))}
            </div>

            {/* Stats Overview */}
            <StatsOverview />
          </div>

          {/* Right Sidebar Column */}
          <div className="xl:block w-full xl:w-80 shrink-0">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-brand-lime rounded-[32px] p-8 min-h-[420px] flex flex-col justify-between shadow-lg shadow-brand-lime/10"
            >
              <div>
                <p className="text-brand-black/80 font-medium mb-6">New course matching your interests</p>
                <div className="bg-brand-black text-white px-3 py-1 rounded-md text-[10px] uppercase tracking-wider font-bold self-start inline-block mb-4">AI</div>
                <h2 className="text-3xl font-bold leading-tight text-brand-black mb-4">AI Video Generation & LLM Fine-Tuning</h2>
                <p className="text-sm text-brand-black/70 mb-6">Master Runway, Pika, and learn to fine-tune large language models.</p>
                <p className="text-2xl font-black text-brand-black">{formatNPR(4499)}</p>
              </div>
              <Link to="/course/8" className="w-full bg-brand-orange text-white py-4 rounded-xl font-bold text-sm shadow-xl shadow-brand-orange/20 hover:bg-[#fa552e] transition-colors mt-6 text-center block">
                Enroll Now
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
