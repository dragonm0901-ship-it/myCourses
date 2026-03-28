import { useState, useEffect } from 'react';
import TopBar from '../components/TopBar';
import CourseCard from '../components/CourseCard';
import { Search, Filter, Grid, List as ListIcon, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { dataService } from '../lib/dataService';

const AllCourses = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [allCourses, setAllCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      const courses = await dataService.getCourses();
      setAllCourses(courses);

      const uniqueCategories = ["All", ...new Set(courses.map(course => course.category))];
      setCategories(uniqueCategories);

      setFilteredCourses(courses); // Initially show all courses
    };
    fetchCourses();
  }, []);

  useEffect(() => {
    if (activeCategory === "All") {
      setFilteredCourses(allCourses);
    } else {
      setFilteredCourses(allCourses.filter(course => course.category === activeCategory));
    }
  }, [activeCategory, allCourses]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full h-full p-4 sm:p-6 lg:p-10"
    >
      <TopBar />

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 w-full overflow-hidden">
        <div className="shrink-0">
          <h2 className="text-2xl sm:text-3xl font-bold text-brand-black dark:text-white">Browse Catalog</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{filteredCourses.length} courses available</p>
        </div>
        <div className="flex gap-2 bg-white dark:bg-gray-800 p-1.5 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 w-full overflow-x-auto hide-scrollbar">
          {categories.map((cat) => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors border ${
                activeCategory === cat 
                ? 'border-brand-blue text-brand-blue dark:border-brand-orange dark:text-brand-orange bg-transparent shadow-none' 
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-brand-black dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-12">
        {filteredCourses.map((course) => (
          <CourseCard key={course.id} {...course} />
        ))}
      </div>
    </motion.div>
  );
};

export default AllCourses;
