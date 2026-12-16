import { Component } from '@angular/core';
import { TrainingCenter } from '../../models/training-center.model';
import { TRAINING_CENTERS } from '../../data/training-centers.data';

@Component({
  selector: 'app-training-centers',
  standalone: true,
  imports: [],
  templateUrl: './training-centers.html',
  styleUrl: './training-centers.css'
})
export class TrainingCenters {
  searchTerm = '';
  centers: TrainingCenter[] = TRAINING_CENTERS;

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm = input.value;
  }

  get filteredCenters(): TrainingCenter[] {
    const query = this.searchTerm.trim().toLowerCase();
    return this.centers.filter(
      (center) =>
        center.accreditationStatus === 'Active' &&
        center.name.toLowerCase().includes(query)
    );
  }
}
