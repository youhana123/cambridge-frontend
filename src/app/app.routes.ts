import { Routes } from '@angular/router';
import { roleGuard } from './guards/auth.guard';
import { Home } from './pages/home/home';
import { TrainingCenters } from './pages/training-centers/training-centers';
import { Trainers } from './pages/trainers/trainers';
import { Login } from './pages/auth/login/login';
import { Register } from './pages/auth/register/register';
import { AdminDashboard } from './pages/admin/admin-dashboard/admin-dashboard';
import { ManageCenters } from './pages/admin/manage-centers/manage-centers';
import { ManageTrainers } from './pages/admin/manage-trainers/manage-trainers';
import { AdminCertificates } from './pages/admin/admin-certificates/admin-certificates';
import { AdminPoints } from './pages/admin/admin-points/admin-points';
import { CenterDashboard } from './pages/center/center-dashboard/center-dashboard';
import { ManageStudents } from './pages/center/manage-students/manage-students';
import { ManageCourses } from './pages/center/manage-courses/manage-courses';
import { AssociatedTrainers } from './pages/center/associated-trainers/associated-trainers';
import { CenterCertificates } from './pages/center/center-certificates/center-certificates';
import { TrainerDashboard } from './pages/trainer/trainer-dashboard/trainer-dashboard';
import { TrainerCourses } from './pages/trainer/trainer-courses/trainer-courses';
import { TrainerStudents } from './pages/trainer/trainer-students/trainer-students';
import { TrainerCertificates } from './pages/trainer/trainer-certificates/trainer-certificates';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'training-centers', component: TrainingCenters },
  { path: 'trainers', component: Trainers },
  { path: 'login', component: Login },
  { path: 'register', component: Register },

  { path: 'admin', component: AdminDashboard, canActivate: [roleGuard('Admin')] },
  { path: 'admin/centers', component: ManageCenters, canActivate: [roleGuard('Admin')] },
  { path: 'admin/trainers', component: ManageTrainers, canActivate: [roleGuard('Admin')] },
  { path: 'admin/certificates', component: AdminCertificates, canActivate: [roleGuard('Admin')] },
  { path: 'admin/points', component: AdminPoints, canActivate: [roleGuard('Admin')] },

  { path: 'center', component: CenterDashboard, canActivate: [roleGuard('TrainingCenter')] },
  { path: 'center/students', component: ManageStudents, canActivate: [roleGuard('TrainingCenter')] },
  { path: 'center/courses', component: ManageCourses, canActivate: [roleGuard('TrainingCenter')] },
  { path: 'center/trainers', component: AssociatedTrainers, canActivate: [roleGuard('TrainingCenter')] },
  { path: 'center/certificates', component: CenterCertificates, canActivate: [roleGuard('TrainingCenter')] },

  { path: 'trainer', component: TrainerDashboard, canActivate: [roleGuard('Trainer')] },
  { path: 'trainer/courses', component: TrainerCourses, canActivate: [roleGuard('Trainer')] },
  { path: 'trainer/students', component: TrainerStudents, canActivate: [roleGuard('Trainer')] },
  { path: 'trainer/certificates', component: TrainerCertificates, canActivate: [roleGuard('Trainer')] },

  { path: '**', component: NotFound }
];
