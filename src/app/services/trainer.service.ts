import { Injectable, computed, inject, signal } from '@angular/core';
import { Trainer } from '../models/trainer.model';
import { TRAINERS } from '../data/trainers.data';
import { TrainingCenterService } from './training-center.service';

@Injectable({
  providedIn: 'root'
})
export class TrainerService {
  private readonly centerService = inject(TrainingCenterService);
  private readonly trainersSignal = signal<Trainer[]>([...TRAINERS]);

  readonly trainers = this.trainersSignal.asReadonly();

  readonly publicTrainers = computed(() => {
    const activeCenterIds = new Set(
      this.centerService.publicCenters().map((center) => center.id)
    );
    return this.trainersSignal().filter(
      (trainer) =>
        trainer.accreditationStatus === 'Active' &&
        activeCenterIds.has(trainer.trainingCenterId)
    );
  });

  getAllTrainers(): Trainer[] {
    return this.trainersSignal();
  }

  getPublicTrainers(): Trainer[] {
    return this.publicTrainers();
  }

  getTrainerById(id: number): Trainer | undefined {
    return this.trainersSignal().find((trainer) => trainer.id === id);
  }

  addTrainer(trainerData: Omit<Trainer, 'id'>): Trainer | null {
    if (!this.centerService.getCenterById(trainerData.trainingCenterId)) {
      return null;
    }
    const current = this.trainersSignal();
    const nextId = current.length > 0 ? Math.max(...current.map((t) => t.id)) + 1 : 1;
    const newTrainer: Trainer = {
      id: nextId,
      ...trainerData
    };
    this.trainersSignal.update((list) => [...list, newTrainer]);
    return newTrainer;
  }

  updateTrainer(updatedTrainer: Trainer): boolean {
    const exists = this.trainersSignal().some((t) => t.id === updatedTrainer.id);
    const centerExists = !!this.centerService.getCenterById(updatedTrainer.trainingCenterId);
    if (!exists || !centerExists) {
      return false;
    }
    this.trainersSignal.update((list) =>
      list.map((trainer) => (trainer.id === updatedTrainer.id ? { ...updatedTrainer } : trainer))
    );
    return true;
  }

  withdrawAccreditation(id: number): boolean {
    const exists = this.trainersSignal().some((t) => t.id === id);
    if (!exists) {
      return false;
    }
    this.trainersSignal.update((list) =>
      list.map((trainer) =>
        trainer.id === id ? { ...trainer, accreditationStatus: 'Inactive' } : trainer
      )
    );
    return true;
  }
}