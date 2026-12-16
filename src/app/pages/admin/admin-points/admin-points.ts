import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminNav } from '../../../components/admin-nav/admin-nav';
import { PointsService } from '../../../services/points.service';

@Component({
  selector: 'app-admin-points',
  standalone: true,
  imports: [ReactiveFormsModule, AdminNav],
  templateUrl: './admin-points.html',
  styleUrl: './admin-points.css'
})
export class AdminPoints {
  private readonly pointsService = inject(PointsService);

  readonly certificateWeight = this.pointsService.certificateWeight;
  readonly hourWeight = this.pointsService.hourWeight;

  statusMessage = '';
  sampleCertificates = 5;
  sampleHours = 40;

  pointsForm = new FormGroup({
    certificateWeight: new FormControl<number>(this.certificateWeight(), {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0)]
    }),
    hourWeight: new FormControl<number>(this.hourWeight(), {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0)]
    })
  });

  get examplePoints(): number {
    return this.pointsService.calculatePoints(this.sampleCertificates, this.sampleHours);
  }

  onSubmit(): void {
    if (this.pointsForm.invalid) {
      this.pointsForm.markAllAsTouched();
      return;
    }
    const { certificateWeight, hourWeight } = this.pointsForm.getRawValue();
    this.pointsService.updateWeights(Number(certificateWeight), Number(hourWeight));
    this.statusMessage = 'Points configuration updated successfully.';
  }
}
