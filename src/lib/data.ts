import type { User, Job, Contract, Conversation } from './types';
import { PlaceHolderImages } from './placeholder-images';

const user1Avatar = PlaceHolderImages.find(p => p.id === 'user-avatar-1');
const user2Avatar = PlaceHolderImages.find(p => p.id === 'user-avatar-2');
const user3Avatar = PlaceHolderImages.find(p => p.id === 'user-avatar-3');

export const mockUsers: User[] = [
  {
    id: 'user-1',
    name: 'Alice Johnson',
    avatarUrl: user1Avatar?.imageUrl || '',
    imageHint: user1Avatar?.imageHint || '',
    isVerified: true,
    country: 'USA',
    rating: 4.9,
    reviews: 120,
    skills: ['Web Development', 'React', 'Node.js'],
  },
  {
    id: 'user-2',
    name: 'Bob Williams',
    avatarUrl: user2Avatar?.imageUrl || '',
    imageHint: user2Avatar?.imageHint || '',
    isVerified: true,
    country: 'Canada',
    rating: 4.8,
    reviews: 85,
    skills: ['Graphic Design', 'UI/UX', 'Figma'],
  },
  {
    id: 'user-3',
    name: 'Charlie Brown',
    avatarUrl: user3Avatar?.imageUrl || '',
    imageHint: user3Avatar?.imageHint || '',
    isVerified: false,
    country: 'UK',
    rating: 5.0,
    reviews: 15,
    skills: ['Content Writing', 'SEO', 'Copywriting'],
  },
];

export const mockJobs: Job[] = [
  {
    id: 'job-1',
    title: 'E-commerce Website Development with React',
    description: 'We are looking for an experienced React developer to build a modern e-commerce platform. The project involves creating a responsive UI, integrating with our backend APIs, and setting up a payment gateway. Must have experience with Next.js and Tailwind CSS.',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'E-commerce', 'Stripe API'],
    budget: { type: 'fixed', amount: 5000 },
    category: 'Web Development',
    proposals: 15,
    postedAt: '2 days ago',
    client: mockUsers[1],
  },
  {
    id: 'job-2',
    title: 'Mobile App UI/UX Design for a Fitness App',
    description: 'We need a talented UI/UX designer to create an engaging and user-friendly interface for our new fitness mobile application. The designer will be responsible for creating wireframes, mockups, and prototypes for both iOS and Android platforms.',
    skills: ['UI/UX Design', 'Figma', 'Mobile App Design', 'Prototyping'],
    budget: { type: 'hourly', hourlyRate: { min: 40, max: 75 } },
    category: 'Design & Creative',
    proposals: 22,
    postedAt: '5 hours ago',
    client: mockUsers[0],
  },
  {
    id: 'job-3',
    title: 'SEO Content Writer for a Tech Blog',
    description: 'We are seeking a skilled content writer to produce high-quality, SEO-optimized articles for our technology blog. Topics will include software development, AI, and cloud computing. A portfolio of published articles is required.',
    skills: ['Content Writing', 'SEO', 'Blogging', 'Copywriting'],
    budget: { type: 'fixed', amount: 800 },
    category: 'Writing & Translation',
    proposals: 8,
    postedAt: '1 week ago',
    client: mockUsers[1],
  },
  {
    id: 'job-4',
    title: 'Full-Stack Developer for SaaS Platform',
    description: 'Looking for a full-stack developer to join our team and work on our growing SaaS platform. The role requires proficiency in Python (Django) for the backend and Vue.js for the frontend. Experience with AWS is a plus.',
    skills: ['Python', 'Django', 'Vue.js', 'PostgreSQL', 'AWS'],
    budget: { type: 'hourly', hourlyRate: { min: 55, max: 90 } },
    category: 'Web Development',
    proposals: 3,
    postedAt: '2 hours ago',
    client: mockUsers[2],
  }
];

export const mockContracts: Contract[] = [
    {
        id: 'contract-1',
        job: mockJobs[0],
        freelancer: mockUsers[0],
        status: 'active',
        totalValue: 5000,
        startDate: '2024-05-01',
        milestones: [
            { id: 'm1', name: 'UI/UX Design Mockups', amount: 1000, status: 'completed', dueDate: '2024-05-15' },
            { id: 'm2', name: 'Frontend Development', amount: 2000, status: 'funded', dueDate: '2024-06-15' },
            { id: 'm3', name: 'Backend Integration & Testing', amount: 2000, status: 'in_progress', dueDate: '2024-07-15' },
        ]
    },
    {
        id: 'contract-2',
        job: mockJobs[2],
        freelancer: mockUsers[2],
        status: 'completed',
        totalValue: 800,
        startDate: '2024-04-10',
        milestones: [
             { id: 'm4', name: 'Article Batch 1 (4 articles)', amount: 400, status: 'completed', dueDate: '2024-04-20' },
             { id: 'm5', name: 'Article Batch 2 (4 articles)', amount: 400, status: 'completed', dueDate: '2024-04-30' },
        ]
    }
];

export const mockConversations: Conversation[] = [
    {
        id: 'conv-1',
        userName: 'Bob Williams',
        userAvatarUrl: user2Avatar?.imageUrl || '',
        userAvatarHint: user2Avatar?.imageHint || '',
        lastMessage: 'Sounds good, I will get it done by tomorrow.',
        lastMessageTime: '10:42 AM',
        unreadCount: 0,
        messages: [
            { id: 'msg1', sender: 'other', text: 'Hey, how is the project going?', timestamp: '9:30 AM' },
            { id: 'msg2', sender: 'user', text: 'Hi Bob, going well! I should have the first draft of the homepage ready for review by end of day.', timestamp: '9:32 AM' },
            { id: 'msg3', sender: 'other', text: 'Sounds good, I will get it done by tomorrow.', timestamp: '10:42 AM' },
        ]
    },
    {
        id: 'conv-2',
        userName: 'Alice Johnson',
        userAvatarUrl: user1Avatar?.imageUrl || '',
        userAvatarHint: user1Avatar?.imageHint || '',
        lastMessage: 'Yes, the new designs are approved. You can start the development.',
        lastMessageTime: 'Yesterday',
        unreadCount: 2,
        messages: [
            { id: 'msg4', sender: 'user', text: 'Hi Alice, are there any updates on the design feedback?', timestamp: 'Yesterday' },
            { id: 'msg5', sender: 'other', text: 'Yes, the new designs are approved. You can start the development.', timestamp: 'Yesterday' },
        ]
    }
];
