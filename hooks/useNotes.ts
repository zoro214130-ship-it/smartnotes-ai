
import { useState, useEffect, createContext, useContext, ReactNode, useCallback } from 'react';
// FIX: Import Priority as a value and other types with 'import type' to fix usage errors.
import { Priority } from '../types';
import type { Note, NoteVersion, OrganizedNoteData } from '../types';

const sampleNotes: Note[] = [
  {
    id: '1',
    title: 'Project Phoenix Kickoff',
    content: 'Meeting with the team to discuss the new project. Key points: budget allocation, timeline, and resource assignment. Need to prepare a presentation for stakeholders.',
    tags: ['meeting', 'project-phoenix', 'planning'],
    project: 'Project Phoenix',
    priority: Priority.High,
    tasks: [
      { text: 'Prepare presentation', completed: false },
      { text: 'Finalize budget', completed: false },
    ],
    summary: 'Kickoff meeting notes for Project Phoenix, covering budget, timeline, and resources.',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    history: [
      { title: 'Project Phoenix Kickoff', content: 'Meeting with the team to discuss the new project.', timestamp: new Date(Date.now() - 86400000 * 3).toISOString() }
    ],
  },
  {
    id: '2',
    title: 'Marketing Campaign Ideas',
    content: 'Brainstorming session for Q3 marketing. Ideas include social media contest, influencer collaboration, and a series of blog posts. The social media contest seems promising.',
    tags: ['marketing', 'ideas', 'q3'],
    project: 'Marketing',
    priority: Priority.Medium,
    tasks: [],
    summary: 'A collection of ideas for the upcoming Q3 marketing campaign.',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
    history: [
       { title: 'Marketing Campaign Ideas', content: 'Brainstorming session for Q3 marketing.', timestamp: new Date(Date.now() - 86400000 * 2).toISOString() }
    ],
  },
   {
    id: '3',
    title: 'Grocery List',
    content: 'Milk, Bread, Eggs, Cheese, Apples. And maybe some ice cream.',
    tags: ['personal', 'shopping'],
    project: 'Personal',
    priority: Priority.Low,
    tasks: [
      { text: 'Milk', completed: true },
      { text: 'Bread', completed: true },
      { text: 'Eggs', completed: false },
    ],
    summary: 'A simple grocery list for the week.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    history: [],
  }
];

interface NotesContextType {
  notes: Note[];
  addNote: (content: string, title: string) => Note;
  updateNoteWithAI: (noteId: string, aiData: OrganizedNoteData) => void;
  updateNoteContent: (noteId: string, content: string, title: string) => void;
  restoreNoteVersion: (noteId: string, version: NoteVersion) => void;
  getNoteById: (noteId: string) => Note | undefined;
}

const NotesContext = createContext<NotesContextType | undefined>(undefined);

export const NotesProvider = ({ children }: { children: ReactNode }) => {
  const [notes, setNotes] = useState<Note[]>(() => {
    try {
      const localData = localStorage.getItem('smartnote-notes');
      return localData ? JSON.parse(localData) : sampleNotes;
    } catch (error) {
      console.error("Could not parse notes from localStorage", error);
      return sampleNotes;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('smartnote-notes', JSON.stringify(notes));
    } catch (error) {
       console.error("Could not save notes to localStorage", error);
    }
  }, [notes]);

  const addNote = (content: string, title: string): Note => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: title || 'Untitled Note',
      content,
      tags: [],
      project: 'General',
      priority: Priority.Medium,
      tasks: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      history: [],
    };
    setNotes(prevNotes => [newNote, ...prevNotes]);
    return newNote;
  };

  const updateNoteWithAI = useCallback((noteId: string, aiData: OrganizedNoteData) => {
    setNotes(prevNotes =>
      prevNotes.map(note => {
        if (note.id === noteId) {
          const oldVersion: NoteVersion = {
            content: note.content,
            title: note.title,
            timestamp: note.updatedAt,
          };
          return {
            ...note,
            title: aiData.title,
            summary: aiData.summary,
            tags: aiData.tags,
            project: aiData.project,
            priority: aiData.priority,
            tasks: aiData.tasks.map(task => ({ ...task, completed: false })),
            updatedAt: new Date().toISOString(),
            history: [oldVersion, ...note.history],
          };
        }
        return note;
      })
    );
  }, []);

  const updateNoteContent = useCallback((noteId: string, content: string, title: string) => {
    setNotes(prevNotes =>
      prevNotes.map(note => {
        if (note.id === noteId) {
           const oldVersion: NoteVersion = {
            content: note.content,
            title: note.title,
            timestamp: note.updatedAt,
          };
          return {
            ...note,
            content,
            title,
            updatedAt: new Date().toISOString(),
            history: [oldVersion, ...note.history],
          };
        }
        return note;
      })
    );
  }, []);

  const restoreNoteVersion = useCallback((noteId: string, version: NoteVersion) => {
    setNotes(prevNotes => 
      prevNotes.map(note => {
        if (note.id === noteId) {
          const currentVersion: NoteVersion = {
            content: note.content,
            title: note.title,
            timestamp: note.updatedAt,
          };
          return {
            ...note,
            content: version.content,
            title: version.title,
            updatedAt: new Date().toISOString(),
            history: [currentVersion, ...note.history.filter(h => h.timestamp !== version.timestamp)],
          };
        }
        return note;
      })
    );
  }, []);

  const getNoteById = useCallback((noteId: string): Note | undefined => {
    return notes.find(note => note.id === noteId);
  }, [notes]);

  return (
    <NotesContext.Provider value={{ notes, addNote, updateNoteWithAI, updateNoteContent, restoreNoteVersion, getNoteById }}>
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => {
  const context = useContext(NotesContext);
  if (context === undefined) {
    throw new Error('useNotes must be used within a NotesProvider');
  }
  return context;
};
