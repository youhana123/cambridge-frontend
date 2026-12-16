import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { TrainingCenters } from './pages/training-centers/training-centers';
import { Trainers } from './pages/trainers/trainers';
import { AdminDashboard } from './pages/admin/admin-dashboard/admin-dashboard';
import { ManageCenters } from './pages/admin/manage-centers/manage-centers';
import { ManageTrainers } from './pages/admin/manage-trainers/manage-trainers';
import { CenterDashboard } from './pages/center/center-dashboard/center-dashboard';
import { ManageStudents } from './pages/center/manage-students/manage-students';
import { ManageCourses } from './pages/center/manage-courses/manage-courses';
import { AssociatedTrainers } from './pages/center/associated-trainers/associated-trainers';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'training-centers', component: TrainingCenters },
  { path: 'trainers', component: Trainers },
  { path: 'admin', component: AdminDashboard },
  { path: 'admin/centers', component: ManageCenters },
  { path: 'admin/trainers', component: ManageTrainers },
  { path: 'center', component: CenterDashboard },
  { path: 'center/students', component: ManageStudents },
  { path: 'center/courses', component: ManageCourses },
  { path: 'center/trainers', component: AssociatedTrainers },
  { path: '**', component: NotFound }
];