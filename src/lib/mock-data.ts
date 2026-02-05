import type { User, Problem, Hackathon, PilotProject, RecentActivity } from '@/lib/types';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl || '';

export const users: User[] = [
  { id: 'user1', name: 'Alice Johnson', email: 'alice@example.com', avatarUrl: findImage('user1'), branch: 'CSE', year: 3, skills: ['React', 'Node.js', 'Python'], interests: ['AI', 'Web Dev'] },
  { id: 'user2', name: 'Bob Williams', email: 'bob@example.com', avatarUrl: findImage('user2'), branch: 'ECE', year: 2, skills: ['Arduino', 'C++', 'Embedded Systems'], interests: ['IoT', 'Robotics'] },
  { id: 'user3', name: 'Charlie Brown', email: 'charlie@example.com', avatarUrl: findImage('user3'), branch: 'MECH', year: 4, skills: ['AutoCAD', 'SolidWorks', '3D Printing'], interests: ['Automotive', 'Aerospace'] },
  { id: 'user4', name: 'Diana Miller', email: 'diana@example.com', avatarUrl: findImage('user4'), branch: 'AI/DS', year: 3, skills: ['TensorFlow', 'PyTorch', 'Scikit-learn'], interests: ['NLP', 'Computer Vision'] },
  { id: 'user5', name: 'Eve Davis', email: 'eve@example.com', avatarUrl: findImage('user5'), branch: 'CIVIL', year: 2, skills: ['AutoCAD', 'Staad.Pro'], interests: ['Sustainable Design', 'Urban Planning'] },
  { id: 'user6', name: 'Frank White', email: 'frank@example.com', avatarUrl: findImage('user6'), branch: 'EEE', year: 4, skills: ['PLC', 'Matlab', 'Power Systems'], interests: ['Renewable Energy', 'Control Systems'] },
];

export const problems: Problem[] = [
  {
    id: 'problem1',
    title: 'Campus Navigation App for Visually Impaired Students',
    description: 'Design and develop a mobile application that uses voice commands and haptic feedback to help visually impaired students navigate the university campus. The app should integrate with campus maps and provide real-time directions.',
    authorId: 'user1',
    tags: ['Mobile App', 'Accessibility', 'AI'],
    createdAt: '2024-07-20T10:00:00Z',
    status: 'In Progress',
    discussion: [
      { id: 'c1', authorId: 'user2', content: 'This is a great idea! We could use BLE beacons for indoor navigation.', createdAt: '2024-07-20T11:30:00Z', isCodeSnippet: false },
      { id: 'c2', authorId: 'user4', content: 'For object detection, we could use a lightweight model like MobileNetV2. Here\'s a sample implementation:\n```python\nimport tensorflow as tf\nmodel = tf.keras.applications.MobileNetV2(input_shape=(224, 224, 3), include_top=False)\n```', createdAt: '2024-07-21T09:00:00Z', isCodeSnippet: true },
    ],
    team: [{ userId: 'user1', role: 'Backend' }, { userId: 'user2', role: 'Hardware' }],
    interested: ['user4'],
  },
  {
    id: 'problem2',
    title: 'IoT-based Smart Waste Management System',
    description: 'Create a system where smart bins equipped with sensors detect fill levels and send data to a central server. The system should then optimize waste collection routes for sanitation staff, saving time and fuel.',
    authorId: 'user2',
    tags: ['IoT', 'Sustainability', 'Hardware'],
    createdAt: '2024-07-19T14:00:00Z',
    status: 'In Progress',
    discussion: [
       { id: 'c3', authorId: 'user6', content: 'We need to consider the power consumption of the sensors. Solar-powered bins could be an option.', createdAt: '2024-07-20T15:00:00Z', isCodeSnippet: false },
    ],
    team: [{ userId: 'user2', role: 'Hardware' }, { userId: 'user6', role: 'Hardware' }, { userId: 'user4', role: 'ML' }],
    interested: ['user3', 'user5'],
  },
  {
    id: 'problem3',
    title: 'AI-Powered Personalised Timetable Generator',
    description: 'An intelligent system that creates a personalized timetable for students based on their course load, preferences, and classroom availability. It should handle clashes and suggest optimal schedules.',
    authorId: 'user4',
    tags: ['AI', 'Web App', 'Productivity'],
    createdAt: '2024-07-22T12:00:00Z',
    discussion: [],
    team: [],
    interested: ['user1', 'user3'],
    status: 'Recruiting Members',
  },
  {
    id: 'problem4',
    title: 'Gamified Learning Platform for Programming',
    description: 'A platform that makes learning programming fun through interactive challenges, leaderboards, and rewards. It should support multiple languages like Python, Java, and C++.',
    authorId: 'user1',
    tags: ['Education', 'Gamification', 'Web App'],
    createdAt: '2024-07-23T09:00:00Z',
    discussion: [],
    team: [],
    interested: [],
    status: 'Active',
  },
];

export const hackathons: Hackathon[] = [
  {
    id: 'hack1',
    title: 'GreenTech Innovation Challenge',
    theme: 'Sustainability and Technology',
    description: 'A 48-hour hackathon to build projects that address environmental challenges using technology. Topics include renewable energy, waste reduction, and sustainable agriculture.',
    rules: ['Teams of 2-4 members.', 'Project must be built during the hackathon.', 'Code must be open-source.'],
    duration: '48 Hours',
    prize: '₹50,000 in cash prizes + Incubation support',
    maxTeamSize: 4,
    teams: [],
  },
  {
    id: 'hack2',
    title: 'AI for Social Good',
    theme: 'Artificial Intelligence and Social Impact',
    description: 'Leverage AI to create solutions for pressing social issues in areas like healthcare, education, and public safety.',
    rules: ['Teams of 1-3 members.', 'Must use at least one AI/ML model.', 'A presentation and demo are required.'],
    duration: '72 Hours',
    maxTeamSize: 3,
    teams: [],
  },
];

export const pilotProjects: PilotProject[] = [
  {
    ...problems[0],
    id: 'pilot1',
    status: 'In Progress',
    team: [
        { userId: 'user1', role: 'Backend' },
        { userId: 'user2', role: 'Hardware' },
        { userId: 'user4', role: 'ML' }
    ],
  },
  {
    id: 'pilot2',
    title: 'Automated Vertical Farming System for Hostels',
    description: 'Develop a compact, automated vertical farming unit that can be installed in student hostels to grow fresh produce. The system should manage lighting, watering, and nutrients automatically.',
    authorId: 'user3',
    tags: ['Automation', 'Agriculture', 'Hardware'],
    createdAt: '2024-06-15T09:00:00Z',
    discussion: [],
    team: [{ userId: 'user3', role: 'Hardware' }, { userId: 'user5', role: 'Design' }],
    interested: ['user6'],
    status: 'Prototype',
  }
];

export const recentActivities: RecentActivity[] = [
    {
        id: 'activity1',
        type: 'comment',
        description: 'Bob Williams commented on "Campus Navigation App..."',
        time: '2h ago',
        problemId: 'problem1'
    },
    {
        id: 'activity2',
        type: 'join',
        description: 'Diana Miller joined the team for "IoT-based Smart Waste..."',
        time: '5h ago',
        problemId: 'problem2'
    },
    {
        id: 'activity3',
        type: 'status',
        description: '"Automated Vertical Farming System" moved to Prototype',
        time: '1d ago',
        problemId: 'pilot2'
    },
    {
        id: 'activity4',
        type: 'join',
        description: 'You joined the team for "IoT-based Smart Waste Management System"',
        time: '2d ago',
        problemId: 'problem2'
    },
     {
        id: 'activity5',
        type: 'comment',
        description: 'Alice Johnson created a new problem "Gamified Learning..."',
        time: '3d ago',
        problemId: 'problem4'
    },
];


export const currentUser: User = users[0];

    