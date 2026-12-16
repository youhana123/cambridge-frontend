import { Injectable, computed, inject } from '@angular/core';
import { TrainingCenter } from '../models/training-center.model';
import { TrainingCenterService } from './training-center.service';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class CenterContextService {
  private readonly authService = inject(AuthService);
  private readonly centerService = inject(TrainingCenterService);

  readonly selectedCenterId = computed<number | null>(() => {
    const user = this.authService.currentUser();
    if (user?.role === 'TrainingCenter' && user.trainingCenterId !== undefined) {
      return user.trainingCenterId;
    }
    return null;
  });

  readonly selectedCenter = computed<TrainingCenter | undefined>(() => {
    const id = this.selectedCenterId();
    return id !== null ? this.centerService.getCenterById(id) : undefined;
  });
}
