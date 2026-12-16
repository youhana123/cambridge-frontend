import { Injectable, computed, inject } from '@angular/core';
import { Trainer } from '../models/trainer.model';
import { TrainerService } from './trainer.service';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class TrainerContextService {
  private readonly authService = inject(AuthService);
  private readonly trainerService = inject(TrainerService);

  readonly selectedTrainerId = computed<number | null>(() => {
    const user = this.authService.currentUser();
    if (user?.role === 'Trainer' && user.trainerId !== undefined) {
      return user.trainerId;
    }
    return null;
  });

  readonly selectedTrainer = computed<Trainer | undefined>(() => {
    const id = this.selectedTrainerId();
    return id !== null ? this.trainerService.getTrainerById(id) : undefined;
  });
}
