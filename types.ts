
export enum Priority {
  Low = 'Low',
  Medium = 'Medium',
  High = 'High',
}

export interface Task {
  text: string;
  completed: boolean;
}

export interface NoteVersion {
  content: string;
  title: string;
  timestamp: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  project: string;
  priority: Priority;
  tasks: Task[];
  summary?: string;
  createdAt: string;
  updatedAt: string;
  history: NoteVersion[];
}

export interface OrganizedNoteData {
    title: string;
    summary: string;
    tags: string[];
    project: string;
    priority: Priority;
    tasks: Omit<Task, 'completed'>[];
}
