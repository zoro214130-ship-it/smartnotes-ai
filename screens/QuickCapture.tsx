
import React, { useState } from 'react';
import { useNotes } from '../hooks/useNotes';
import Toast from '../components/Toast';
import type { Screen } from '../App';

interface QuickCaptureProps {
  setActiveScreen: (screen: Screen) => void;
}

const QuickCapture: React.FC<QuickCaptureProps> = ({ setActiveScreen }) => {
  const { addNote } = useNotes();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const handleSave = () => {
    if (!content.trim()) {
      setToast({ message: 'Note content cannot be empty.', type: 'error' });
      return;
    }
    addNote(content, title);
    setToast({ message: 'Note saved successfully!', type: 'success' });
    setTitle('');
    setContent('');
    setTimeout(() => setActiveScreen('Dashboard'), 1000);
  };

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Quick Capture</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Jot down your thoughts instantly. No friction.</p>
      </header>

      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
        <div className="space-y-6">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title (optional)"
            className="w-full p-3 text-lg font-semibold bg-transparent border-b-2 border-slate-200 dark:border-slate-700 focus:outline-none focus:border-primary transition"
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start writing..."
            className="w-full h-64 p-3 bg-light dark:bg-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition resize-y"
            rows={15}
          />
        </div>
        <div className="mt-6 flex justify-end">
          <button
            onClick={handleSave}
            className="px-8 py-3 bg-primary text-white font-bold rounded-lg hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-transform transform hover:scale-105"
          >
            Save Note
          </button>
        </div>
      </div>
       {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default QuickCapture;
