import { Injectable, computed, signal } from '@angular/core';
import { TrainingCenter } from '../models/training-center.model';
import { TRAINING_CENTERS } from '../data/training-centers.data';

@Injectable({
  providedIn: 'root'
})
export class TrainingCenterService {
  private readonly centersSignal = signal<TrainingCenter[]>([...TRAINING_CENTERS]);

  readonly centers = this.centersSignal.asReadonly();

  readonly publicCenters = computed(() =>
    this.centersSignal().filter((center) => center.accreditationStatus === 'Active')
  );

  getAllCenters(): TrainingCenter[] {
    return this.centersSignal();
  }

  getPublicCenters(): TrainingCenter[] {
    return this.publicCenters();
  }

  getCenterById(id: number): TrainingCenter | undefined {
    return this.centersSignal().find((center) => center.id === id);
  }

  addCenter(centerData: Omit<TrainingCenter, 'id'>): TrainingCenter {
    const current = this.centersSignal();
    const nextId = current.length > 0 ? Math.max(...current.map((c) => c.id)) + 1 : 1;
    const newCenter: TrainingCenter = {
      id: nextId,
      ...centerData
    };
    this.centersSignal.update((list) => [...list, newCenter]);
    return newCenter;
  }

  updateCenter(updatedCenter: TrainingCenter): boolean {
    const exists = this.centersSignal().some((c) => c.id === updatedCenter.id);
    if (!exists) {
      return false;
    }
    this.centersSignal.update((list) =>
      list.map((center) => (center.id === updatedCenter.id ? { ...updatedCenter } : center))
    );
    return true;
  }

  withdrawAccreditation(id: number): boolean {
    const exists = this.centersSignal().some((c) => c.id === id);
    if (!exists) {
      return false;
    }
    this.centersSignal.update((list) =>
      list.map((center) =>
        center.id === id ? { ...center, accreditationStatus: 'Inactive' } : center
      )
    );
    return true;
  }
}