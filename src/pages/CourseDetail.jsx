import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, Play, Share2, ChevronUp, ChevronDown, Star, Users, Clock, CheckCircle2, Lock, BookOpen, ChevronRight, Layout as LayoutIcon, Code2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import TopBar from '../components/TopBar';
import { formatNPR } from '../data/courseData';
import { useAuth } from '../context/AuthContext';
import { dataService } from '../lib/dataService';
import PlaygroundEditor from '../components/PlaygroundEditor';
import AssessmentEngine from '../components/AssessmentEngine';

const CourseDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('Description'); // Changed from 'curriculum' to 'Description' to match original tab names
  const [completedLessons, setCompletedLessons] = useState(new Set());
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openSection, setOpenSection] = useState(0);
  const [selectedLesson, setSelectedLesson] = useState(null);

  useEffect(() => {
    const initData = async () => {
      setLoading(true);
      const fetchedCourse = await dataService.getCourseById(id);
      setCourse(fetchedCourse);

      if (user && fetchedCourse) {
        const progress = await dataService.getProgress(user.id, fetchedCourse.id);
        const completedSet = new Set(progress.filter(p => p.completed).map(p => p.lesson_id));
        setCompletedLessons(completedSet);
      }
      
      if (fetchedCourse?.sections?.[0]?.lessons?.[0]) {
        setSelectedLesson(fetchedCourse.sections[0].lessons[0]);
      }
      setLoading(false);
    };

    initData();
  }, [id, user]);

  if (loading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-brand-surface dark:bg-gray-950">
        <div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!course) return <div className="p-10 text-center text-white">Course not found</div>;

  const toggleLesson = async (lessonId) => {
    const newCompleted = new Set(completedLessons);
    const isNowCompleted = !newCompleted.has(lessonId);

    if (isNowCompleted) newCompleted.add(lessonId);
    else newCompleted.delete(lessonId);
    
    setCompletedLessons(newCompleted);

    // Save to Supabase if logged in
    if (user) {
      await dataService.updateProgress(user.id, course.id, lessonId, isNowCompleted);
    }
  };

  const totalTime = course.sections.reduce((acc, s) => {
    const mins = s.lessons.reduce((a, l) => a + parseInt(l.time), 0);
    return acc + mins;
  }, 0);
  const hours = Math.floor(totalTime / 60);
  const mins = totalTime % 60;

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="w-full flex flex-col h-full p-4 sm:p-6 lg:p-10"
    >
      <TopBar />

      <div className="flex flex-col xl:flex-row gap-8 mt-2 h-full pb-10 w-full overflow-hidden">
        
        {/* Left Column */}
        <div className="flex-1 w-full flex flex-col">
          <div className="mb-6">
            <div className="text-sm text-gray-500 dark:text-gray-400 mb-4 flex items-center gap-2">
              <Link to="/courses" className="hover:text-brand-orange transition-colors">Courses</Link> / {course.category} / {course.title}
            </div>
            <div className="flex items-center gap-4">
              <Link to="/" className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                <ChevronLeft size={28} className="text-brand-black dark:text-white" />
              </Link>
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-brand-black dark:text-white leading-tight">{course.title}</h2>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">By {course.instructor}</p>
              </div>
            </div>
          </div>

          {/* Video Player */}
          <div className="relative w-full aspect-video rounded-3xl overflow-hidden bg-gray-200 dark:bg-gray-800 group flex-shrink-0">
            {selectedLesson?.quiz ? (
              <div className="w-full h-full p-8 flex items-center justify-center bg-gray-50 dark:bg-gray-900/50">
                <div className="w-full max-w-2xl">
                  <AssessmentEngine 
                    courseId={course.id}
                    lessonId={selectedLesson.id}
                    quiz={selectedLesson.quiz}
                    onComplete={(score, passed) => {
                      if (passed) toggleLesson(selectedLesson.id);
                    }}
                  />
                </div>
              </div>
            ) : (
              <div className="w-full h-full flex items-center justify-center" style={{ backgroundColor: course.color + '20' }}>
                <div className="bg-white/90 dark:bg-gray-900/90 p-10 rounded-full shadow-2xl backdrop-blur-sm group-hover:scale-110 transition-transform duration-500 cursor-pointer">
                  <Play size={40} className="text-brand-orange ml-1 fill-current" />
                </div>
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center">
                  <span className="text-brand-black dark:text-white font-bold bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl border border-white/30 truncate max-w-[70%]">
                    {selectedLesson?.title || 'Click to Play'}
                  </span>
                  <div className="flex gap-2">
                    <button className="p-2 bg-white/20 backdrop-blur-md rounded-lg text-white hover:bg-white/30 transition-colors">
                      <Share2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="flex justify-between items-center mt-8 border-b border-gray-200 dark:border-gray-700 w-full overflow-hidden">
            <div className="flex gap-2 sm:gap-4 w-full overflow-x-auto hide-scrollbar">
              {['Description', 'Materials', 'Practice', 'Reviews'].map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 sm:px-6 py-3 font-semibold text-sm rounded-t-xl transition-colors shrink-0 ${
                    activeTab === tab 
                    ? 'bg-brand-blue text-white' 
                    : 'text-gray-500 dark:text-gray-400 hover:text-brand-black dark:hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <button className="hidden sm:flex items-center gap-2 text-brand-orange font-semibold text-sm pb-3 hover:opacity-80 transition-opacity shrink-0 ml-4">
              <Share2 size={16} /> Share
            </button>
          </div>

          {/* Tab Content */}
          <div className="mt-6 flex-1 text-gray-700 dark:text-gray-300 leading-relaxed text-[15px] space-y-4">
            {activeTab === 'Description' && (
              <>
                <p>{course.description}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-100 dark:border-gray-700 text-center">
                    <p className="text-2xl font-black text-brand-black dark:text-white">{course.totalLessons}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Total Lessons</p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-100 dark:border-gray-700 text-center">
                    <p className="text-2xl font-black text-brand-black dark:text-white">{hours}h {mins}m</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Total Duration</p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-100 dark:border-gray-700 text-center">
                    <p className="text-2xl font-black text-brand-black dark:text-white">{course.rating}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Rating</p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-100 dark:border-gray-700 text-center">
                    <p className="text-2xl font-black text-brand-black dark:text-white">{course.students.toLocaleString()}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Students</p>
                  </div>
                </div>
              </>
            )}
            {activeTab === 'Materials' && (
              <div className="space-y-3">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Downloadable resources for each section are available after enrollment.</p>
                {course.sections.map((section, idx) => (
                  <div key={idx} className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-100 dark:border-gray-700 flex justify-between items-center">
                    <span className="font-semibold text-brand-black dark:text-white">{section.level} Materials</span>
                    <span className="text-xs bg-brand-blue/10 text-brand-blue px-3 py-1 rounded-lg font-bold">{section.lessons.length} files</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'Reviews' && (
              <div className="space-y-4">
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-5xl font-black text-brand-black dark:text-white">{course.rating}</span>
                  <div>
                    <div className="flex gap-1">
                      {[1,2,3,4,5].map(s => <Star key={s} size={18} className="text-yellow-400" fill={s <= Math.round(course.rating) ? "currentColor" : "none"} />)}
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{course.reviews} reviews</p>
                  </div>
                </div>
                <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-3 mb-3">
                    <img src={course.avatars[0]} className="w-10 h-10 rounded-full object-cover" />
                    <div><p className="font-bold text-brand-black dark:text-white text-sm">Verified Student</p><p className="text-xs text-gray-400">2 weeks ago</p></div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300">"Fantastic course! The {course.sections[2]?.level || 'Advanced'} section was incredibly detailed. The instructor explains complex topics clearly."</p>
                </div>
              </div>
            )}
            {activeTab === 'Practice' && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <PlaygroundEditor 
                  initialCode={`<!-- Practice: ${course.title} -->\n<h1>${course.title}</h1>\n<p>Experiment with your code here!</p>\n\n<style>\n  h1 { color: #5B58EB; }\n  p { font-family: sans-serif; }\n</style>`}
                />
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar — Course Outline */}
        <div className="w-full xl:w-[400px] shrink-0 flex flex-col">
          {/* Price & Enroll */}
          <div className="bg-white dark:bg-gray-800 rounded-[24px] p-6 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-3xl font-black text-brand-black dark:text-white">{formatNPR(course.price)}</span>
            </div>
            <button className="w-full bg-brand-orange text-white py-4 rounded-2xl font-bold text-sm shadow-lg shadow-brand-orange/20 hover:bg-[#fa552e] transition-all hover:-translate-y-0.5 mb-3">
              Enroll Now
            </button>
            <p className="text-xs text-center text-gray-400">30-day money back guarantee</p>
          </div>

          {/* Stats */}
          <div className="flex gap-3 mb-6 flex-wrap">
            <div className="bg-white dark:bg-gray-800 text-brand-black dark:text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 shadow-sm border border-gray-100 dark:border-gray-700">
              <Clock size={16} className="text-brand-orange" /> {hours}h {mins}m
            </div>
            <div className="bg-white dark:bg-gray-800 text-brand-black dark:text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 shadow-sm border border-gray-100 dark:border-gray-700">
              <Users size={16} className="text-brand-blue" /> {course.students.toLocaleString()}
            </div>
            <div className="bg-white dark:bg-gray-800 text-brand-black dark:text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 shadow-sm border border-gray-100 dark:border-gray-700">
              <Star size={16} className="text-yellow-400" fill="currentColor" /> {course.rating}
            </div>
          </div>

          {/* Outline List */}
          <h3 className="text-lg font-bold text-brand-black dark:text-white mb-4">Course Curriculum</h3>
          <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
            {course.sections.map((section, idx) => {
              const isOpen = openSection === idx;
              return (
                <div 
                  key={idx} 
                  className={`rounded-2xl border transition-colors ${
                    isOpen ? 'border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-800 shadow-sm' : 'border-gray-100 dark:border-gray-700 bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800'
                  }`}
                >
                  <button 
                    onClick={() => setOpenSection(isOpen ? -1 : idx)}
                    className="w-full p-5 flex justify-between items-center text-left"
                  >
                    <div>
                      <span className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md mr-2 ${
                        section.level === 'Beginner' ? 'bg-emerald-600 text-white' :
                        section.level === 'Intermediate' ? 'bg-blue-600 text-white' :
                        section.level === 'Advanced' ? 'bg-indigo-600 text-white' :
                        'bg-orange-600 text-white'
                      }`}>{section.level}</span>
                      <span className="text-xs text-gray-400 dark:text-gray-500">{section.lessons.length} lessons · {section.totalTime}</span>
                    </div>
                    <div className={`p-1 rounded-full border border-gray-200 dark:border-gray-600 ${isOpen ? 'bg-gray-100 dark:bg-gray-700' : ''}`}>
                      {isOpen ? <ChevronUp size={16} className="text-brand-black dark:text-white" /> : <ChevronDown size={16} className="text-gray-400" />}
                    </div>
                  </button>

                  <motion.div 
                    initial={false}
                    animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-1 space-y-3">
                      {section.lessons.map((lesson, lIdx) => (
                        <div 
                          key={lIdx} 
                          onClick={() => setSelectedLesson(lesson)}
                          className={`flex justify-between items-center text-sm group cursor-pointer p-2 rounded-xl transition-all ${
                            selectedLesson?.id === lesson.id 
                            ? 'bg-brand-blue/10 text-brand-blue' 
                            : 'text-brand-black dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/50'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            {completedLessons.has(lesson.id) ? (
                              <CheckCircle2 size={14} className="text-brand-lime" />
                            ) : (
                              <Play size={10} className={`${selectedLesson?.id === lesson.id ? 'text-brand-blue' : 'text-gray-400'} group-hover:text-brand-orange transition-colors fill-current`} />
                            )}
                            <span className="group-hover:text-brand-orange transition-colors line-clamp-1">{lesson.title}</span>
                          </div>
                          <span className="text-gray-400 dark:text-gray-500 text-[10px] shrink-0 ml-2 font-mono uppercase tracking-tighter">
                            {lesson.quiz ? 'Quiz' : lesson.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default CourseDetail;
