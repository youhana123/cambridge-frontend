import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { TrainingCenters } from './pages/training-centers/training-centers';
import { Trainers } from './pages/trainers/trainers';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'training-centers', component: TrainingCenters },
  { path: 'trainers', component: Trainers },
  { path: '**', component: NotFound }
];
