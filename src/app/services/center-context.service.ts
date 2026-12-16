import { Injectable, computed, inject, signal } from '@angular/core';
import { TrainingCenter } from '../models/training-center.model';
import { TrainingCenterService } from './training-center.service';

@Injectable({
  providedIn: 'root'
})
export class CenterContextService {
  private readonly centerService = inject(TrainingCenterService);
  private readonly selectedCenterIdSignal = signal<number | null>(
    this.centerService.centers()[0]?.id ?? null
  );

  readonly selectedCenterId = this.selectedCenterIdSignal.asReadonly();

  readonly selectedCenter = computed<TrainingCenter | undefined>(() => {
    const id = this.selectedCenterIdSignal();
    return id !== null ? this.centerService.getCenterById(id) : undefined;
  });

  setSelectedCenterId(centerId: number | null): void {
    if (centerId === null) {
      this.selectedCenterIdSignal.set(null);
      return;
    }
    if (this.centerService.getCenterById(centerId)) {
      this.selectedCenterIdSignal.set(centerId);
    }
  }
}