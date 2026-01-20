export type User = {
  id: string;
  name: string;
  avatarUrl: string;
  imageHint: string;
  isVerified: boolean;
  country: string;
  rating: number;
  reviews: number;
  skills: string[];
};

export type Job = {
  id: string;
  title: string;
  description: string;
  skills: string[];
  budget: {
    type: 'fixed' | 'hourly';
    amount: number;
    hourlyRate?: { min: number; max: number };
  };
  category: string;
  proposals: number;
  postedAt: string;
  client: User;
};

export type Proposal = {
  id: string;
  freelancer: User;
  coverLetter: string;
  bid: number;
  submittedAt: string;
};

export type Contract = {
  id: string;
  job: Job;
  freelancer: User;
  status: 'active' | 'completed' | 'paused';
  totalValue: number;
  startDate: string;
  milestones: Milestone[];
};

export type Milestone = {
  id: string;
  name: string;
  amount: number;
  status: 'funded' | 'in_progress' | 'submitted' | 'completed';
  dueDate: string;
};

export type Message = {
    id: string;
    sender: 'user' | 'other';
    text: string;
    timestamp: string;
};

export type Conversation = {
    id: string;
    userName: string;
    userAvatarUrl: string;
    userAvatarHint: string;
    lastMessage: string;
    lastMessageTime: string;
    unreadCount: number;
    messages: Message[];
};
