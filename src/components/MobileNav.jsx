import { Link, useLocation } from 'react-router-dom';
import { LayoutGrid, FolderOpen, Bookmark, Settings } from 'lucide-react';

const mobileNavItems = [
  { icon: LayoutGrid, path: '/', label: 'Home' },
  { icon: FolderOpen, path: '/courses', label: 'Courses' },
  { icon: Bookmark, path: '/bookmarks', label: 'Saved' },
  { icon: Settings, path: '/settings', label: 'Profile' },
];

const MobileNav = () => {
  const location = useLocation();

  return (
    <nav className="sm:hidden fixed bottom-0 left-0 w-full bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 shadow-[0_-4px_20px_rgb(0,0,0,0.05)] dark:shadow-[0_-4px_20px_rgb(0,0,0,0.4)] z-50 px-6 py-3 pb-safe">
      <div className="flex justify-between items-center max-w-sm mx-auto">
        {mobileNavItems.map((item, idx) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
          return (
            <Link 
              key={idx} 
              to={item.path}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${
                isActive 
                  ? 'text-brand-orange scale-110' 
                  : 'text-gray-400 dark:text-gray-500 hover:text-brand-black dark:hover:text-white'
              }`}
            >
              <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
              <span className={`text-[10px] font-bold ${isActive ? 'text-brand-orange' : 'text-gray-400 dark:text-gray-500'}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNav;
