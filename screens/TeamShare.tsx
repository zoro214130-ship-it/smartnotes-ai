
import React, { useState } from 'react';
import { useNotes } from '../hooks/useNotes';
import Modal from '../components/Modal';
import Toast from '../components/Toast';
import type { Note } from '../types';

const TeamShare: React.FC = () => {
  const { notes } = useNotes();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [noteToShare, setNoteToShare] = useState<Note | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const handleShareClick = (note: Note) => {
    setNoteToShare(note);
    setIsModalOpen(true);
  };
  
  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    setIsModalOpen(false);
    setToast({ message: `Invite sent for "${noteToShare?.title}"!`, type: 'success' });
  };


  return (
    <div className="animate-fade-in">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Team & Share</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Collaborate with your team or share notes with anyone.</p>
      </header>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-700">
            <tr>
              <th className="p-4 font-semibold text-sm">Title</th>
              <th className="p-4 font-semibold text-sm hidden md:table-cell">Project</th>
              <th className="p-4 font-semibold text-sm hidden lg:table-cell">Last Updated</th>
              <th className="p-4 font-semibold text-sm text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {notes.map(note => (
              <tr key={note.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                <td className="p-4 font-medium">{note.title}</td>
                <td className="p-4 text-slate-500 dark:text-slate-400 hidden md:table-cell">{note.project}</td>
                <td className="p-4 text-slate-500 dark:text-slate-400 hidden lg:table-cell">
                  {new Date(note.updatedAt).toLocaleDateString()}
                </td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => handleShareClick(note)}
                    className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-sky-700 transition"
                  >
                    Share
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={`Share "${noteToShare?.title}"`}>
        <form onSubmit={handleSendInvite}>
          <p className="mb-4 text-slate-600 dark:text-slate-300">Invite people to collaborate on this note.</p>
          <input
            type="email"
            placeholder="Enter email address..."
            required
            className="w-full p-3 bg-light dark:bg-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition mb-4"
          />
          <div className="flex items-center gap-4 mb-6">
            <select className="w-full p-3 bg-light dark:bg-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary transition">
              <option>Can view</option>
              <option>Can edit</option>
            </select>
            <button
              type="submit"
              className="px-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-sky-700 transition"
            >
              Send
            </button>
          </div>
          <div className="text-sm text-slate-500">
              This is a demonstration. No actual emails will be sent.
          </div>
        </form>
      </Modal>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default TeamShare;
