
import React from 'react';
import type { Note } from '../types';
import { ICONS } from '../constants';

interface NoteCardProps {
  note: Note;
  onClick: () => void;
}

const PriorityBadge: React.FC<{ priority: string }> = ({ priority }) => {
  const color = {
    High: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
    Medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    Low: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
  }[priority] || 'bg-slate-100 text-slate-800';

  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${color}`}>
      {priority} Priority
    </span>
  );
};

const NoteCard: React.FC<NoteCardProps> = ({ note, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 p-6 cursor-pointer border border-transparent hover:border-primary animate-fade-in"
    >
      <div className="flex justify-between items-start">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 pr-4">{note.title}</h3>
        <PriorityBadge priority={note.priority} />
      </div>
      <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 line-clamp-2">{note.summary || note.content}</p>
      
      <div className="flex items-center text-xs text-slate-400 dark:text-slate-500 mb-4">
        <div className="flex items-center mr-4">
          {ICONS.project}
          <span className="ml-1">{note.project}</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {note.tags.slice(0, 3).map(tag => (
          <span key={tag} className="bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-200 px-2 py-1 text-xs font-semibold rounded-full flex items-center">
            {ICONS.tag} <span className="ml-1">{tag}</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default NoteCard;
