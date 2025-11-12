
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './screens/Dashboard';
import QuickCapture from './screens/QuickCapture';
import SmartOrganizer from './screens/SmartOrganizer';
import TeamShare from './screens/TeamShare';
import ArchiveHistory from './screens/ArchiveHistory';
import { NotesProvider } from './hooks/useNotes';

export type Screen = 'Dashboard' | 'Quick Capture' | 'Smart Organizer' | 'Team/Share' | 'Archive/History';

const App: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<Screen>('Dashboard');

  const renderScreen = () => {
    switch (activeScreen) {
      case 'Dashboard':
        return <Dashboard />;
      case 'Quick Capture':
        return <QuickCapture setActiveScreen={setActiveScreen} />;
      case 'Smart Organizer':
        return <SmartOrganizer />;
      case 'Team/Share':
        return <TeamShare />;
      case 'Archive/History':
        return <ArchiveHistory />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <NotesProvider>
      <div className="flex h-screen bg-light dark:bg-dark font-sans">
        <Sidebar activeScreen={activeScreen} setActiveScreen={setActiveScreen} />
        <main className="flex-1 overflow-y-auto transition-all duration-300">
          <div className="p-4 sm:p-6 lg:p-8">
            {renderScreen()}
          </div>
        </main>
      </div>
    </NotesProvider>
  );
};

export default App;
