import { TrainingCenter } from '../models/training-center.model';

export const TRAINING_CENTERS: TrainingCenter[] = [
  {
    id: 1,
    name: 'Cambridge Tech Academy',
    location: 'Amman, Jordan',
    description: 'Specializes in software engineering, cloud computing, and cybersecurity certifications.',
    accreditationStatus: 'Active',
    accreditationDate: '2024-03-15'
  },
  {
    id: 2,
    name: 'Horizon Business Institute',
    location: 'Irbid, Jordan',
    description: 'Offers accredited executive leadership, project management, and finance programs.',
    accreditationStatus: 'Active',
    accreditationDate: '2023-11-01'
  },
  {
    id: 3,
    name: 'Global Language & Skills Hub',
    location: 'Zarqa, Jordan',
    description: 'Focuses on academic English, IELTS preparation, and corporate communication.',
    accreditationStatus: 'Active',
    accreditationDate: '2024-06-20'
  },
  {
    id: 4,
    name: 'Future Data Science Center',
    location: 'Aqaba, Jordan',
    description: 'Provides intensive bootcamps in data analytics, AI, and machine learning.',
    accreditationStatus: 'Active',
    accreditationDate: '2025-01-10'
  },
  {
    id: 5,
    name: 'Legacy Vocational College',
    location: 'Madaba, Jordan',
    description: 'Technical and mechanical workshops currently undergoing accreditation renewal.',
    accreditationStatus: 'Inactive',
    accreditationDate: '2021-05-12'
  },
  {
    id: 6,
    name: 'Summit Design Studio',
    location: 'Amman, Jordan',
    description: 'UI/UX design and digital media center with paused accreditation status.',
    accreditationStatus: 'Inactive',
    accreditationDate: '2022-08-30'
  }
];
