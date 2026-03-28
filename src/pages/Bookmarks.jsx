import TopBar from '../components/TopBar';
import CourseCard from '../components/CourseCard';
import { motion } from 'framer-motion';
import { COURSES } from '../data/courseData';
import { useBookmarks } from '../context/BookmarkContext';

const Bookmarks = () => {
  const { isBookmarked } = useBookmarks();
  const saved = COURSES.filter(c => isBookmarked(c.id));

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full flex flex-col h-full p-4 sm:p-6 lg:p-10"
    >
      <TopBar />

      <h2 className="text-2xl sm:text-3xl font-bold text-brand-black dark:text-white mb-2">Saved Courses</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8 text-sm sm:text-base">Quickly access the materials you've bookmarked for later.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {saved.map((course) => (
          <CourseCard key={course.id} {...course} />
        ))}
      </div>
      
      {saved.length === 0 && (
        <div className="flex-1 flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 mt-20">
          <p>No bookmarked courses yet.</p>
        </div>
      )}
    </motion.div>
  );
};

export default Bookmarks;
