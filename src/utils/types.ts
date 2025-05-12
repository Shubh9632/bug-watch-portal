
export type UserRole = 'admin' | 'developer' | 'tester';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export type BugSeverity = 'low' | 'medium' | 'high' | 'critical';
export type BugStatus = 'open' | 'in-progress' | 'fixed' | 'closed';

export interface Bug {
  id: string;
  title: string;
  description: string;
  stepsToReproduce: string;
  severity: BugSeverity;
  status: BugStatus;
  createdBy: string; // User ID
  assignedTo?: string; // User ID
  createdAt: string;
  updatedAt: string;
  project?: string;
  attachments?: string[];
}

export interface Comment {
  id: string;
  bugId: string;
  userId: string;
  text: string;
  createdAt: string;
}

export interface StatusUpdate {
  id: string;
  bugId: string;
  userId: string;
  previousStatus: BugStatus;
  newStatus: BugStatus;
  comment: string;
  createdAt: string;
}
