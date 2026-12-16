import { Component, computed, inject } from '@angular/core';
import { CenterNav } from '../../../components/center-nav/center-nav';
import { CenterContextService } from '../../../services/center-context.service';
import { TrainerService } from '../../../services/trainer.service';

@Component({
  selector: 'app-associated-trainers',
  standalone: true,
  imports: [CenterNav],
  templateUrl: './associated-trainers.html',
  styleUrl: './associated-trainers.css'
})
export class AssociatedTrainers {
  private readonly centerContext = inject(CenterContextService);
  private readonly trainerService = inject(TrainerService);

  readonly selectedCenterId = this.centerContext.selectedCenterId;

  readonly trainers = computed(() => {
    const id = this.selectedCenterId();
    return id !== null
      ? this.trainerService.trainers().filter((t) => t.trainingCenterId === id)
      : [];
  });
}