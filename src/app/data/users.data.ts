import { User } from '../models/user.model';

export const MOCK_USERS: User[] = [
  { id: 1, username: 'admin', password: 'Admin123!', role: 'Admin' },
  { id: 2, username: 'center', password: 'Center123!', role: 'TrainingCenter', trainingCenterId: 1 },
  { id: 3, username: 'trainer', password: 'Trainer123!', role: 'Trainer', trainerId: 1 }
];
