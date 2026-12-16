import { Component, inject } from '@angular/core';
import { TrainingCenter } from '../../models/training-center.model';
import { TrainingCenterService } from '../../services/training-center.service';

@Component({
  selector: 'app-training-centers',
  standalone: true,
  imports: [],
  templateUrl: './training-centers.html',
  styleUrl: './training-centers.css'
})
export class TrainingCenters {
  private readonly centerService = inject(TrainingCenterService);
  searchTerm = '';

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm = input.value;
  }

  get filteredCenters(): TrainingCenter[] {
    const query = this.searchTerm.trim().toLowerCase();
    return this.centerService
      .getPublicCenters()
      .filter((center) => center.name.toLowerCase().includes(query));
  }
}