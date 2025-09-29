import React from 'react';
import { type View } from '../../types';
import { NAV_ITEMS } from '../../constants';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  return (
    <aside className="w-16 md:w-64 bg-secondary flex-col flex-shrink-0 hidden sm:flex">
      <div className="flex items-center justify-center md:justify-start md:pl-6 h-20 border-b border-border-color">
         <div className="bg-accent p-2 rounded-lg">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /></svg>
        </div>
        <h1 className="hidden md:block ml-3 text-xl font-bold text-white">Finanztor</h1>
      </div>
      <nav className="flex-1 px-2 md:px-4 py-4 space-y-2">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setCurrentView(item.id as View)}
            className={`w-full flex items-center p-3 rounded-lg transition-colors ${
              currentView === item.id
                ? 'bg-accent text-white'
                : 'text-muted hover:bg-border-color hover:text-white'
            }`}
          >
            {item.icon}
            <span className="hidden md:block ml-4 font-semibold">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-border-color">
          <div className="flex items-center">
              <img src="https://picsum.photos/40" alt="User" className="rounded-full" />
              <div className="hidden md:block ml-3">
                  <p className="text-sm font-semibold text-white">Quản trị viên</p>
                  <p className="text-xs text-muted">Người dùng Premium</p>
              </div>
          </div>
      </div>
    </aside>
  );
};

export default Sidebar;