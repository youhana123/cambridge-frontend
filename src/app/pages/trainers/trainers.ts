import { Component } from '@angular/core';
import { Trainer } from '../../models/trainer.model';
import { TrainingCenter } from '../../models/training-center.model';
import { TRAINERS } from '../../data/trainers.data';
import { TRAINING_CENTERS } from '../../data/training-centers.data';

@Component({
  selector: 'app-trainers',
  standalone: true,
  imports: [],
  templateUrl: './trainers.html',
  styleUrl: './trainers.css'
})
export class Trainers {
  searchTerm = '';
  trainers: Trainer[] = TRAINERS;
  centers: TrainingCenter[] = TRAINING_CENTERS;

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm = input.value;
  }

  getCenterById(centerId: number): TrainingCenter | undefined {
    return this.centers.find((center) => center.id === centerId);
  }

  getCenterName(centerId: number): string {
    return this.getCenterById(centerId)?.name ?? 'Unknown Center';
  }

  get filteredTrainers(): Trainer[] {
    const query = this.searchTerm.trim().toLowerCase();
    return this.trainers.filter((trainer) => {
      const center = this.getCenterById(trainer.trainingCenterId);
      const isCenterActive = center?.accreditationStatus === 'Active';
      const isTrainerActive = trainer.accreditationStatus === 'Active';
      const matchesSearch = trainer.name.toLowerCase().includes(query);
      return isTrainerActive && isCenterActive && matchesSearch;
    });
  }
}
