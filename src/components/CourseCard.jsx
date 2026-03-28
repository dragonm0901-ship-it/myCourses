import { useRef } from 'react';
import gsap from 'gsap';
import { motion } from 'framer-motion';
import { Bookmark } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatNPR } from '../data/courseData';
import { useBookmarks } from '../context/BookmarkContext';

/**
 * @param {{
 *  id: number,
 *  category: string,
 *  title: string,
 *  progress: number,
 *  totalLessons: number,
 *  completedLessons: number,
 *  color: string,
 *  avatars: string[],
 *  price: number
 * }} props
 */
const CourseCard = ({ id, category, title, progress, totalLessons, completedLessons, color, avatars, price }) => {
  const cardRef = useRef(/** @type {HTMLDivElement|null} */ (null));
  const { isBookmarked, toggleBookmark } = useBookmarks();
  
  const bookmarked = isBookmarked(id);

  /** @param {React.MouseEvent} e */
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    gsap.to(cardRef.current, { rotateX, rotateY, transformPerspective: 1000, ease: "power2.out", duration: 0.4 });
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, { rotateX: 0, rotateY: 0, ease: "power2.out", duration: 0.6 });
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="p-6 md:p-8 rounded-[32px] text-white flex flex-col justify-between min-h-[290px] w-full transition-shadow hover:shadow-2xl" 
      style={{ backgroundColor: color, transformStyle: 'preserve-3d', color: (color === '#C5FF41' || color === '#F59E0B') ? '#1A1A1A' : '#fff' }}
    >
      <div className="flex flex-col flex-1">
        <div className="flex justify-between items-start mb-4">
          <span className="border border-current bg-transparent px-3 py-1 rounded-md text-[10px] uppercase tracking-wider font-bold">
            {category}
          </span>
          <button 
            type="button"
            onClick={(e) => {
              e.preventDefault();
              toggleBookmark(id);
            }} 
            className="opacity-80 hover:opacity-100 transition-opacity z-10 cursor-pointer"
          >
            <Bookmark size={22} fill={bookmarked ? "currentColor" : "none"} strokeWidth={2} />
          </button>
        </div>
        <h3 className="text-xl font-bold leading-tight pr-4 line-clamp-2 mb-2">{title}</h3>
        {price && (
          <span className="text-sm font-black opacity-90 mt-1">{formatNPR(price)}</span>
        )}
      </div>

      <div className="space-y-4 mt-4 shrink-0">
        <div>
          <div className="flex justify-between text-sm font-medium mb-2 opacity-90">
            <span>Progress</span>
            <span>{completedLessons}/{totalLessons} lessons</span>
          </div>
          <div className="w-full bg-black/15 h-1.5 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
              className="h-full shrink-0 rounded-full"
              style={{ backgroundColor: (color === '#C5FF41' || color === '#F59E0B') ? '#1A1A1A' : '#fff' }}
            />
          </div>
        </div>
        
        <div className="flex justify-between items-end">
          <div className="flex -space-x-3">
            {avatars?.slice(0, 3).map((avatar, idx) => (
              <img 
                key={idx} 
                src={avatar} 
                className="w-8 h-8 rounded-full border-2 object-cover"
                style={{ borderColor: color }}
                alt="Student"
              />
            ))}
          </div>
          <Link 
            to={`/course/${id}`} 
            className="font-bold py-2 px-5 rounded-xl text-sm transition-transform hover:scale-105 active:scale-95 shadow-lg"
            style={{ 
              backgroundColor: (color === '#C5FF41' || color === '#F59E0B') ? '#FF5F38' : '#C5FF41',
              color: (color === '#C5FF41' || color === '#F59E0B') ? '#fff' : '#1A1A1A'
            }}
          >
            Continue
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
