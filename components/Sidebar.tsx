
import React, { useState } from 'react';
import type { Screen } from '../App';
import { ICONS } from '../constants';

interface SidebarProps {
  activeScreen: Screen;
  setActiveScreen: (screen: Screen) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeScreen, setActiveScreen }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  // FIX: Changed JSX.Element to React.ReactNode to resolve potential JSX namespace issues.
  const navItems: { name: Screen; icon: React.ReactNode }[] = [
    { name: 'Dashboard', icon: ICONS.dashboard },
    { name: 'Quick Capture', icon: ICONS.capture },
    { name: 'Smart Organizer', icon: ICONS.organizer },
    { name: 'Team/Share', icon: ICONS.share },
    { name: 'Archive/History', icon: ICONS.archive },
  ];

  // FIX: Changed JSX.Element to React.ReactNode.
  const NavButton = ({ name, icon }: { name: Screen; icon: React.ReactNode }) => (
    <button
      onClick={() => {
        setActiveScreen(name);
        setSidebarOpen(false);
      }}
      className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
        activeScreen === name
          ? 'bg-primary text-white shadow-md'
          : 'text-slate-500 dark:text-slate-400 hover:bg-sky-100 dark:hover:bg-slate-700'
      }`}
    >
      {icon}
      <span className="ml-4 hidden lg:block">{name}</span>
    </button>
  );

  return (
    <>
      {/* Mobile Header and Hamburger */}
      <header className="lg:hidden sticky top-0 z-20 flex items-center justify-between w-full p-4 bg-white/80 dark:bg-dark/80 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700">
        <h1 className="text-xl font-bold text-primary">SmartNote</h1>
        <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="text-slate-600 dark:text-slate-300">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path></svg>
        </button>
      </header>

      {/* Sidebar */}
      <aside className={`fixed lg:relative z-30 lg:z-auto lg:translate-x-0 inset-y-0 left-0 w-64 lg:w-20 xl:w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-4 transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center mb-8">
          <div className="bg-primary p-2 rounded-lg">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
          </div>
          <h1 className="ml-3 text-2xl font-bold text-primary hidden lg:block">SmartNote</h1>
        </div>
        <nav className="space-y-2">
          {navItems.map(item => <NavButton key={item.name} name={item.name} icon={item.icon} />)}
        </nav>
      </aside>
       {isSidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/50 z-20 lg:hidden" />}
    </>
  );
};

export default Sidebar;
