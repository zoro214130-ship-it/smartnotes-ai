
import React, { useState } from 'react';
import { useNotes } from '../hooks/useNotes';
import { organizeNoteContent } from '../services/geminiService';
import Spinner from '../components/Spinner';
import Toast from '../components/Toast';
import { ICONS } from '../constants';
import type { Note, OrganizedNoteData } from '../types';

const SmartOrganizer: React.FC = () => {
  const { notes, updateNoteWithAI } = useNotes();
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [aiData, setAiData] = useState<OrganizedNoteData | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const handleOrganize = async () => {
    if (!selectedNote) return;
    setIsLoading(true);
    setAiData(null);
    try {
      const result = await organizeNoteContent(selectedNote.content);
      setAiData(result);
      setToast({ message: 'Note analysis complete!', type: 'success' });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
      setToast({ message: errorMessage, type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleApply = () => {
    if (!selectedNote || !aiData) return;
    updateNoteWithAI(selectedNote.id, aiData);
    setToast({ message: 'Note updated successfully!', type: 'success' });
    setSelectedNote(null);
    setAiData(null);
  };
  
  const handleNoteSelect = (note: Note) => {
    setSelectedNote(note);
    setAiData(null);
  };

  return (
    <div className="animate-fade-in">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Smart Organizer</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Let AI turn your messy thoughts into structured ideas.</p>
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
                <p className={`text-sm truncate ${selectedNote?.id === note.id ? 'text-sky-200' : 'text-slate-500 dark:text-slate-400'}`}>{note.content}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Organizer View */}
        <div className="flex-1">
          {selectedNote ? (
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
              <h2 className="text-2xl font-bold mb-4">{selectedNote.title}</h2>
              <p className="whitespace-pre-wrap bg-light dark:bg-slate-700 p-4 rounded-md mb-6">{selectedNote.content}</p>
              <button
                onClick={handleOrganize}
                disabled={isLoading}
                className="w-full flex justify-center items-center px-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-sky-700 disabled:bg-slate-400 disabled:cursor-not-allowed transition"
              >
                {isLoading ? <Spinner size="sm" /> : <>{ICONS.magic} <span>Organize with AI</span></>}
              </button>

              {aiData && (
                <div className="mt-8 animate-fade-in space-y-4">
                  <h3 className="text-xl font-bold">AI Suggestions</h3>
                  <div><strong>Title:</strong> {aiData.title}</div>
                  <div><strong>Summary:</strong> {aiData.summary}</div>
                  <div><strong>Project:</strong> {aiData.project}</div>
                  <div><strong>Priority:</strong> {aiData.priority}</div>
                  <div><strong>Tags:</strong> {aiData.tags.join(', ')}</div>
                  {aiData.tasks.length > 0 && (
                    <div>
                      <strong>Tasks:</strong>
                      <ul className="list-disc list-inside ml-4">
                        {aiData.tasks.map((task, i) => <li key={i}>{task.text}</li>)}
                      </ul>
                    </div>
                  )}
                  <button onClick={handleApply} className="mt-4 px-6 py-2 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition">
                    Apply Suggestions
                  </button>
                </div>
              )}

            </div>
          ) : (
            <div className="flex items-center justify-center h-full bg-slate-100 dark:bg-slate-800 rounded-xl p-8 text-center">
              <p className="text-slate-500">Select a note from the left to get started.</p>
            </div>
          )}
        </div>
      </div>
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default SmartOrganizer;
