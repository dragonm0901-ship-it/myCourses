import Sidebar from './Sidebar';
import MobileNav from './MobileNav';

/** @param {{ children: React.ReactNode }} props */
const Layout = ({ children }) => {
  return (
    <main className="bg-brand-surface dark:bg-gray-950 min-h-screen w-full flex overflow-hidden font-satoshi text-brand-black dark:text-gray-100 transition-all duration-500 ease-in-out">
      <Sidebar />
      <MobileNav />
      <section className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <div className="flex-1 overflow-y-auto p-0 sm:p-4 md:p-6 lg:p-8 pb-24 sm:pb-4 md:pb-6 lg:pb-8 custom-scrollbar">
          <div className="max-w-[1600px] mx-auto min-h-full bg-brand-surface dark:bg-gray-900/40 rounded-none sm:rounded-[32px] md:rounded-[48px] border-y border-x-0 sm:border-x border-gray-100 dark:border-gray-800 shadow-sm transition-all duration-500 overflow-hidden">
            {children}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Layout;
