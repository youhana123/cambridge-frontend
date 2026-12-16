import { Component, inject } from '@angular/core';
import { Trainer } from '../../models/trainer.model';
import { TrainerService } from '../../services/trainer.service';
import { TrainingCenterService } from '../../services/training-center.service';

@Component({
  selector: 'app-trainers',
  standalone: true,
  imports: [],
  templateUrl: './trainers.html',
  styleUrl: './trainers.css'
})
export class Trainers {
  private readonly trainerService = inject(TrainerService);
  private readonly centerService = inject(TrainingCenterService);
  searchTerm = '';

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm = input.value;
  }

  getCenterName(centerId: number): string {
    return this.centerService.getCenterById(centerId)?.name ?? 'Unknown Center';
  }

  get filteredTrainers(): Trainer[] {
    const query = this.searchTerm.trim().toLowerCase();
    return this.trainerService
      .getPublicTrainers()
      .filter((trainer) => trainer.name.toLowerCase().includes(query));
  }
}