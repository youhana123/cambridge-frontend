import { Course } from '../models/course.model';

export const COURSES: Course[] = [
  {
    id: 1,
    title: 'Cloud Architecture Essentials',
    description: 'Hands-on cloud deployment, networking, and container orchestration.',
    trainingCenterId: 1,
    trainerId: 1,
    trainingHours: 40,
    startDate: '2026-02-01',
    endDate: '2026-03-15'
  },
  {
    id: 2,
    title: 'Cybersecurity Foundations',
    description: 'Core security controls, threat analysis, and risk mitigation.',
    trainingCenterId: 1,
    trainerId: 6,
    trainingHours: 32,
    startDate: '2026-03-10',
    endDate: '2026-04-20'
  },
  {
    id: 3,
    title: 'Agile & Scrum Leadership',
    description: 'Sprint planning, backlog management, and agile team delivery.',
    trainingCenterId: 2,
    trainerId: 2,
    trainingHours: 24,
    startDate: '2026-02-15',
    endDate: '2026-03-10'
  },
  {
    id: 4,
    title: 'Academic IELTS Intensive',
    description: 'Structured preparation for reading, writing, listening, and speaking.',
    trainingCenterId: 3,
    trainerId: 3,
    trainingHours: 36,
    startDate: '2026-01-20',
    endDate: '2026-03-01'
  },
  {
    id: 5,
    title: 'Applied Machine Learning with Python',
    description: 'Supervised and unsupervised models with real-world datasets.',
    trainingCenterId: 4,
    trainerId: 4,
    trainingHours: 48,
    startDate: '2026-04-01',
    endDate: '2026-05-30'
  },
  {
    id: 6,
    title: 'Industrial PLC Programming',
    description: 'Automation workflows and programmable logic controller labs.',
    trainingCenterId: 5,
    trainerId: 5,
    trainingHours: 30,
    startDate: '2026-05-05',
    endDate: '2026-06-15'
  }
];
