
import React, { useState } from 'react';
import { useNotes } from '../hooks/useNotes';
import type { Note, NoteVersion } from '../types';
import { ICONS } from '../constants';
import Toast from '../components/Toast';

const ArchiveHistory: React.FC = () => {
  const { notes, restoreNoteVersion } = useNotes();
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [viewingVersion, setViewingVersion] = useState<NoteVersion | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const handleRestore = (version: NoteVersion) => {
    if (!selectedNote) return;
    restoreNoteVersion(selectedNote.id, version);
    setToast({ message: 'Note version restored!', type: 'success' });
    
    // Refresh selected note data after restore
    const updatedNote = notes.find(n => n.id === selectedNote.id);
    if (updatedNote) {
       setSelectedNote(updatedNote);
    }
    setViewingVersion(null);
  };
  
  const handleNoteSelect = (note: Note) => {
    setSelectedNote(note);
    setViewingVersion(null);
  }

  return (
    <div className="animate-fade-in">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Archive & History</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Review and restore previous versions of your notes.</p>
      </header>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Notes List */}
        <div className="lg:w-1/3">
          <h2 className="text-lg font-semibold mb-4">Select a Note</h2>
          <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-2">
            {notes.map(note => (
              <button
                key={note.id}
                onClick={() => handleNoteSelect(note)}
                className={`w-full text-left p-3 rounded-lg transition ${
                  selectedNote?.id === note.id ? 'bg-primary text-white shadow' : 'bg-white dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700'
                }`}
              >
                <h3 className="font-semibold truncate">{note.title}</h3>
                <p className={`text-sm truncate ${selectedNote?.id === note.id ? 'text-sky-200' : 'text-slate-500 dark:text-slate-400'}`}>{note.history.length} versions</p>
              </button>
            ))}
          </div>
        </div>

        {/* History View */}
        <div className="flex-1">
          {selectedNote ? (
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold mb-4">History for "{selectedNote.title}"</h2>
              {selectedNote.history.length > 0 ? (
                <div className="space-y-3">
                  {selectedNote.history.map((version) => (
                    <div key={version.timestamp} className="p-3 bg-light dark:bg-slate-700 rounded-lg flex justify-between items-center">
                      <div>
                        <p className="font-semibold">{version.title}</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          Saved on {new Date(version.timestamp).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex gap-2">
                         <button onClick={() => setViewingVersion(version)} className="px-3 py-1 bg-white dark:bg-slate-600 text-sm font-semibold rounded-md shadow-sm">View</button>
                         <button onClick={() => handleRestore(version)} className="px-3 py-1 bg-primary text-white text-sm font-semibold rounded-md shadow-sm hover:bg-sky-700 transition">Restore</button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-slate-500">No previous versions available for this note.</p>
              )}
            </div>
          ) : (
            <div className="flex items-center justify-center h-full bg-slate-100 dark:bg-slate-800 rounded-xl p-8 text-center">
              <p className="text-slate-500">Select a note to view its history.</p>
            </div>
          )}
        </div>
      </div>
      
      {viewingVersion && selectedNote && (
          <div className="fixed inset-0 bg-black/50 z-40 flex justify-center items-center p-4" onClick={() => setViewingVersion(null)}>
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-2xl animate-slide-in" onClick={(e) => e.stopPropagation()}>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">Viewing Version from {new Date(viewingVersion.timestamp).toLocaleString()}</h3>
                   <h4 className="text-lg font-semibold mb-4 text-slate-600 dark:text-slate-300">{viewingVersion.title}</h4>
                   <div className="whitespace-pre-wrap max-h-[50vh] overflow-y-auto p-4 bg-light dark:bg-slate-700 rounded-md">
                       {viewingVersion.content}
                   </div>
                   <div className="mt-6 flex justify-end gap-4">
                     <button onClick={() => setViewingVersion(null)} className="px-4 py-2 bg-slate-200 dark:bg-slate-600 rounded-lg hover:bg-slate-300 transition">Close</button>
                     <button onClick={() => handleRestore(viewingVersion)} className="px-4 py-2 bg-primary text-white rounded-lg flex items-center hover:bg-sky-700 transition">
                       {ICONS.restore} Restore this version
                     </button>
                   </div>
                </div>
            </div>
        </div>
      )}

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default ArchiveHistory;
