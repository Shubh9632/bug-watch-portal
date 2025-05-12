
import { Bug, Comment, StatusUpdate, User } from './types';

export const mockUsers: User[] = [
  {
    id: 'user-1',
    name: 'John Admin',
    email: 'admin@example.com',
    role: 'admin',
    avatar: 'https://i.pravatar.cc/150?img=1',
  },
  {
    id: 'user-2',
    name: 'Sarah Developer',
    email: 'developer@example.com',
    role: 'developer',
    avatar: 'https://i.pravatar.cc/150?img=2',
  },
  {
    id: 'user-3',
    name: 'Mike Tester',
    email: 'tester@example.com',
    role: 'tester',
    avatar: 'https://i.pravatar.cc/150?img=3',
  },
];

export const mockBugs: Bug[] = [
  {
    id: 'bug-1',
    title: 'Login page throws error on Firefox',
    description: 'Users are unable to log in when using Firefox browser',
    stepsToReproduce: '1. Open Firefox browser\n2. Navigate to login page\n3. Enter credentials\n4. Click login button',
    severity: 'high',
    status: 'open',
    createdBy: 'user-3',
    assignedTo: 'user-2',
    createdAt: '2025-03-15T14:22:00Z',
    updatedAt: '2025-03-15T14:22:00Z',
    project: 'User Authentication',
  },
  {
    id: 'bug-2',
    title: 'Dashboard charts not loading data',
    description: 'The pie chart on the dashboard shows no data even when data exists',
    stepsToReproduce: '1. Login to the system\n2. Navigate to dashboard\n3. Observe the pie chart is empty',
    severity: 'medium',
    status: 'in-progress',
    createdBy: 'user-3',
    assignedTo: 'user-2',
    createdAt: '2025-03-10T09:45:00Z',
    updatedAt: '2025-03-11T13:30:00Z',
    project: 'Dashboard',
  },
  {
    id: 'bug-3',
    title: 'Export function generates corrupted PDF',
    description: 'When exporting reports as PDF, the file is corrupted and cannot be opened',
    stepsToReproduce: '1. Go to Reports section\n2. Select any report\n3. Click Export as PDF\n4. Try to open the downloaded file',
    severity: 'critical',
    status: 'open',
    createdBy: 'user-3',
    assignedTo: undefined,
    createdAt: '2025-03-14T11:20:00Z',
    updatedAt: '2025-03-14T11:20:00Z',
    project: 'Reporting',
  },
  {
    id: 'bug-4',
    title: 'User profile image upload fails',
    description: 'When trying to upload a profile image, the system throws a 500 error',
    stepsToReproduce: '1. Go to profile settings\n2. Click on Change Avatar\n3. Select an image file\n4. Click Upload',
    severity: 'low',
    status: 'fixed',
    createdBy: 'user-3',
    assignedTo: 'user-2',
    createdAt: '2025-03-05T16:40:00Z',
    updatedAt: '2025-03-08T10:15:00Z',
    project: 'User Profiles',
  },
  {
    id: 'bug-5',
    title: 'Notification bell shows incorrect count',
    description: 'The notification count badge shows more notifications than actually exist',
    stepsToReproduce: '1. Log in to the system\n2. Look at the notification bell icon in the header\n3. Compare the count with actual notifications',
    severity: 'low',
    status: 'closed',
    createdBy: 'user-3',
    assignedTo: 'user-2',
    createdAt: '2025-02-28T13:10:00Z',
    updatedAt: '2025-03-05T09:20:00Z',
    project: 'Notifications',
  },
];

export const mockComments: Comment[] = [
  {
    id: 'comment-1',
    bugId: 'bug-1',
    userId: 'user-2',
    text: 'I can reproduce this issue. Working on a fix now.',
    createdAt: '2025-03-15T15:30:00Z',
  },
  {
    id: 'comment-2',
    bugId: 'bug-1',
    userId: 'user-3',
    text: 'Also happens on Firefox mobile browsers.',
    createdAt: '2025-03-15T16:45:00Z',
  },
  {
    id: 'comment-3',
    bugId: 'bug-2',
    userId: 'user-2',
    text: 'Found the issue. The API endpoint is returning malformed JSON.',
    createdAt: '2025-03-11T13:30:00Z',
  },
];

export const mockStatusUpdates: StatusUpdate[] = [
  {
    id: 'status-1',
    bugId: 'bug-2',
    userId: 'user-2',
    previousStatus: 'open',
    newStatus: 'in-progress',
    comment: 'Starting work on this issue now.',
    createdAt: '2025-03-11T10:15:00Z',
  },
  {
    id: 'status-2',
    bugId: 'bug-4',
    userId: 'user-2',
    previousStatus: 'in-progress',
    newStatus: 'fixed',
    comment: 'Fixed the issue. The problem was with the file size validation.',
    createdAt: '2025-03-08T10:15:00Z',
  },
  {
    id: 'status-3',
    bugId: 'bug-5',
    userId: 'user-1',
    previousStatus: 'fixed',
    newStatus: 'closed',
    comment: 'Verified fix and closing this issue.',
    createdAt: '2025-03-05T09:20:00Z',
  },
];

// Helper function to get user by ID
export const getUserById = (id: string): User | undefined => {
  return mockUsers.find(user => user.id === id);
};

// Helper function to get bugs by assigned user
export const getBugsByAssignedUser = (userId: string): Bug[] => {
  return mockBugs.filter(bug => bug.assignedTo === userId);
};

// Helper function to get bugs by created user
export const getBugsByCreatedUser = (userId: string): Bug[] => {
  return mockBugs.filter(bug => bug.createdBy === userId);
};

// Helper function to get comments by bug ID
export const getCommentsByBugId = (bugId: string): Comment[] => {
  return mockComments.filter(comment => comment.bugId === bugId);
};

// Helper function to get status updates by bug ID
export const getStatusUpdatesByBugId = (bugId: string): StatusUpdate[] => {
  return mockStatusUpdates.filter(update => update.bugId === bugId);
};
