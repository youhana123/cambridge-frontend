import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { TrainingCenters } from './pages/training-centers/training-centers';
import { Trainers } from './pages/trainers/trainers';
import { AdminDashboard } from './pages/admin/admin-dashboard/admin-dashboard';
import { ManageCenters } from './pages/admin/manage-centers/manage-centers';
import { ManageTrainers } from './pages/admin/manage-trainers/manage-trainers';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'training-centers', component: TrainingCenters },
  { path: 'trainers', component: Trainers },
  { path: 'admin', component: AdminDashboard },
  { path: 'admin/centers', component: ManageCenters },
  { path: 'admin/trainers', component: ManageTrainers },
  { path: '**', component: NotFound }
];