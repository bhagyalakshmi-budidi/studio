export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  branch: 'CSE' | 'ECE' | 'EEE' | 'MECH' | 'CIVIL' | 'AI/DS';
  year: number;
  skills: string[];
  interests: string[];
  githubUrl?: string;
  linkedinUrl?: string;
};

export type Comment = {
  id: string;
  authorId: string;
  content: string;
  createdAt: string;
  isCodeSnippet: boolean;
};

export type TeamMember = {
  userId: string;
  role: 'Frontend' | 'Backend' | 'ML' | 'Hardware' | 'Design' | 'General';
};

export type Problem = {
  id: string;
  title: string;
  description: string;
  authorId: string;
  tags: string[];
  createdAt: string;
  discussion: Comment[];
  team: TeamMember[];
  interested: string[]; // User IDs
  status?: 'Active' | 'Recruiting Members' | 'In Progress';
};

export type Hackathon = {
  id: string;
  title: string;
  theme: string;
  description: string;
  rules: string[];
  duration: string;
  maxTeamSize: number;
  prize?: string;
  teams: { name: string; members: string[]; submissionUrl?: string }[];
};

export type PilotProject = Problem & {
  status: 'Idea' | 'In Progress' | 'Prototype' | 'Completed';
};

export type RecentActivity = {
  id: string;
  type: 'comment' | 'join' | 'status';
  description: string;
  time: string;
  problemId: string;
};

    