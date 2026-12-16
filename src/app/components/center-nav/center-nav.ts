import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TrainingCenterService } from '../../services/training-center.service';
import { CenterContextService } from '../../services/center-context.service';

@Component({
  selector: 'app-center-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './center-nav.html',
  styleUrl: './center-nav.css'
})
export class CenterNav {
  private readonly centerService = inject(TrainingCenterService);
  private readonly centerContext = inject(CenterContextService);

  readonly centers = this.centerService.centers;
  readonly selectedCenterId = this.centerContext.selectedCenterId;

  onCenterChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.centerContext.setSelectedCenterId(value ? Number(value) : null);
  }
}