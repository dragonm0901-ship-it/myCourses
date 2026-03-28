import { Link, useLocation } from 'react-router-dom';
import { LayoutGrid, FolderOpen, FileEdit, BarChart3, Bookmark, Award, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import UserAvatar from './UserAvatar';

const navItems = [
  { icon: LayoutGrid, path: '/', label: 'Dashboard' },
  { icon: FolderOpen, path: '/courses', label: 'Courses' },
  { icon: FileEdit, path: '/assignments', label: 'Assignments' },
  { icon: BarChart3, path: '/analytics', label: 'Analytics' },
  { icon: Award, path: '/certificates', label: 'Certificates' },
  { icon: Bookmark, path: '/bookmarks', label: 'Bookmarks' },
];

const Sidebar = () => {
  const location = useLocation();
  const { user, signOut } = useAuth();

  return (
    <aside className="w-[68px] h-[85vh] bg-white dark:bg-gray-900 ml-4 my-auto rounded-[24px] shadow-[0_4px_20px_rgb(0,0,0,0.04)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.3)] hidden sm:flex flex-col items-center py-8 justify-between z-10 shrink-0 border border-gray-100/60 dark:border-gray-800 transition-colors duration-300">
      <div className="flex flex-col items-center">
        <nav className="flex flex-col gap-6">
          {navItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || (item.path !== '/' && location.pathname.startsWith(item.path));
            return (
              <Link 
                key={idx} 
                to={item.path}
                title={item.label}
                className={`p-2.5 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/30 scale-110' 
                    : 'text-gray-400 dark:text-gray-500 hover:text-brand-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                <Icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col items-center gap-6">
        <Link 
          to="/settings"
          title="Settings"
          className={`p-2.5 rounded-xl transition-all duration-300 ${
            location.pathname === '/settings'
              ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/30 scale-110'
              : 'text-gray-400 dark:text-gray-500 hover:text-brand-black dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          <Settings size={20} strokeWidth={location.pathname === '/settings' ? 2.5 : 1.8} />
        </Link>
        {user ? (
          <button 
            title="Log Out" 
            onClick={signOut}
            className="p-2.5 rounded-xl text-gray-400 dark:text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors mt-2"
          >
            <LogOut size={20} strokeWidth={1.8} />
          </button>
        ) : (
          <Link 
            to="/signin"
            title="Sign In"
            className="p-2.5 rounded-xl text-gray-400 dark:text-gray-500 hover:text-brand-blue hover:bg-brand-blue/10 transition-colors mt-2"
          >
            <LogOut size={20} className="rotate-180" strokeWidth={1.8} />
          </Link>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
