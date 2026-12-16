export interface User {
  id: number;
  username: string;
  password: string;
  role: string;
  trainingCenterId?: number;
  trainerId?: number;
}
