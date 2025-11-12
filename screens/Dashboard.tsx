
import React, { useState, useMemo } from 'react';
import { useNotes } from '../hooks/useNotes';
import NoteCard from '../components/NoteCard';
import type { Note } from '../types';

type GroupBy = 'project' | 'tag' | 'priority';

const Dashboard: React.FC = () => {
  const { notes } = useNotes();
  const [groupBy, setGroupBy] = useState<GroupBy>('project');
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);

  // FIX: Explicitly type `groupedNotes` to resolve the 'map does not exist' error.
  const groupedNotes: Record<string, Note[]> = useMemo(() => {
    if (!notes || notes.length === 0) return {};

    const groups: Record<string, Note[]> = {};

    notes.forEach(note => {
      let keys: string[] = [];
      if (groupBy === 'project') {
        keys = [note.project || 'Uncategorized'];
      } else if (groupBy === 'priority') {
        keys = [note.priority];
      } else if (groupBy === 'tag') {
        keys = note.tags.length > 0 ? note.tags : ['Untagged'];
      }

      keys.forEach(key => {
        if (!groups[key]) {
          groups[key] = [];
        }
        groups[key].push(note);
      });
    });
    
    return Object.fromEntries(Object.entries(groups).sort(([a], [b]) => a.localeCompare(b)));

  }, [notes, groupBy]);

  const renderNoteDetail = () => {
    if (!selectedNote) return null;
    return (
        <div className="fixed inset-0 bg-black/50 z-40 flex justify-center items-center" onClick={() => setSelectedNote(null)}>
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-11/12 max-w-2xl p-6 animate-slide-in" onClick={(e) => e.stopPropagation()}>
                <h2 className="text-2xl font-bold mb-4">{selectedNote.title}</h2>
                <div className="whitespace-pre-wrap max-h-[60vh] overflow-y-auto p-4 bg-light dark:bg-slate-700 rounded-md">
                    {selectedNote.content}
                </div>
                 <button onClick={() => setSelectedNote(null)} className="mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-sky-700 transition">Close</button>
            </div>
        </div>
    );
  };

  return (
    <div className="animate-fade-in">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Your notes, perfectly organized.</p>
      </header>

      <div className="mb-6 flex space-x-2 p-1 bg-slate-200 dark:bg-slate-800 rounded-lg max-w-xs">
        {(['project', 'tag', 'priority'] as GroupBy[]).map(group => (
          <button
            key={group}
            onClick={() => setGroupBy(group)}
            className={`flex-1 px-3 py-1.5 text-sm font-semibold rounded-md capitalize transition ${
              groupBy === group ? 'bg-white dark:bg-slate-700 text-primary shadow' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {group}
          </button>
        ))}
      </div>

      {Object.keys(groupedNotes).length > 0 ? (
        <div className="space-y-8">
          {Object.entries(groupedNotes).map(([groupName, notesInGroup]) => (
            <section key={groupName}>
              <h2 className="text-xl font-semibold mb-4 capitalize text-slate-700 dark:text-slate-300 border-b-2 border-primary pb-2">{groupName}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {notesInGroup.map(note => (
                  <NoteCard key={note.id} note={note} onClick={() => setSelectedNote(note)} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <h2 className="text-xl font-semibold text-slate-600 dark:text-slate-400">No notes yet!</h2>
          <p className="text-slate-500 mt-2">Try the "Quick Capture" to add your first note.</p>
        </div>
      )}
      {renderNoteDetail()}
    </div>
  );
};

export default Dashboard;
