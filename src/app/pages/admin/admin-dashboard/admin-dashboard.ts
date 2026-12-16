import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdminNav } from '../../../components/admin-nav/admin-nav';
import { TrainingCenterService } from '../../../services/training-center.service';
import { TrainerService } from '../../../services/trainer.service';
import { CertificateService } from '../../../services/certificate.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterLink, AdminNav],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {
  private readonly centerService = inject(TrainingCenterService);
  private readonly trainerService = inject(TrainerService);
  private readonly certificateService = inject(CertificateService);

  readonly totalCenters = computed(() => this.centerService.centers().length);
  readonly activeCenters = computed(
    () => this.centerService.centers().filter((c) => c.accreditationStatus === 'Active').length
  );
  readonly inactiveCenters = computed(
    () => this.centerService.centers().filter((c) => c.accreditationStatus !== 'Active').length
  );
  readonly totalTrainers = computed(() => this.trainerService.trainers().length);
  readonly activeTrainers = computed(
    () => this.trainerService.trainers().filter((t) => t.accreditationStatus === 'Active').length
  );
  readonly inactiveTrainers = computed(
    () => this.trainerService.trainers().filter((t) => t.accreditationStatus !== 'Active').length
  );
  readonly totalCertificates = computed(() => this.certificateService.certificates().length);
}
