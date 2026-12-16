import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminNav } from '../../../components/admin-nav/admin-nav';
import { Trainer } from '../../../models/trainer.model';
import { TrainerService } from '../../../services/trainer.service';
import { TrainingCenterService } from '../../../services/training-center.service';

@Component({
  selector: 'app-manage-trainers',
  standalone: true,
  imports: [ReactiveFormsModule, AdminNav],
  templateUrl: './manage-trainers.html',
  styleUrl: './manage-trainers.css'
})
export class ManageTrainers {
  private readonly trainerService = inject(TrainerService);
  private readonly centerService = inject(TrainingCenterService);

  readonly trainers = this.trainerService.trainers;
  readonly centers = this.centerService.centers;

  editingTrainerId: number | null = null;
  statusMessage = '';
  errorMessage = '';

  trainerForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    specialization: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    trainingCenterId: new FormControl<number | null>(null, { validators: [Validators.required] }),
    accreditationStatus: new FormControl('Active', { nonNullable: true, validators: [Validators.required] }),
    accreditationDate: new FormControl('', { nonNullable: true, validators: [Validators.required] })
  });

  getCenterName(centerId: number): string {
    return this.centerService.getCenterById(centerId)?.name ?? 'Unknown Center';
  }

  onSubmit(): void {
    this.errorMessage = '';
    if (this.trainerForm.invalid) {
      this.trainerForm.markAllAsTouched();
      return;
    }

    const raw = this.trainerForm.getRawValue();
    const centerId = Number(raw.trainingCenterId);

    if (!this.centerService.getCenterById(centerId)) {
      this.errorMessage = 'Selected training center does not exist.';
      return;
    }

    if (this.editingTrainerId !== null) {
      const updated = this.trainerService.updateTrainer({
        id: this.editingTrainerId,
        name: raw.name,
        specialization: raw.specialization,
        trainingCenterId: centerId,
        accreditationStatus: raw.accreditationStatus,
        accreditationDate: raw.accreditationDate
      });
      if (updated) {
        this.statusMessage = 'Trainer updated successfully.';
        this.cancelEdit();
      }
    } else {
      const added = this.trainerService.addTrainer({
        name: raw.name,
        specialization: raw.specialization,
        trainingCenterId: centerId,
        accreditationStatus: raw.accreditationStatus,
        accreditationDate: raw.accreditationDate
      });
      if (added) {
        this.statusMessage = 'Trainer added successfully.';
        this.trainerForm.reset({
          name: '',
          specialization: '',
          trainingCenterId: null,
          accreditationStatus: 'Active',
          accreditationDate: ''
        });
      } else {
        this.errorMessage = 'Failed to add trainer: invalid training center.';
      }
    }
  }

  startEdit(trainer: Trainer): void {
    this.editingTrainerId = trainer.id;
    this.statusMessage = '';
    this.errorMessage = '';
    this.trainerForm.setValue({
      name: trainer.name,
      specialization: trainer.specialization,
      trainingCenterId: trainer.trainingCenterId,
      accreditationStatus: trainer.accreditationStatus,
      accreditationDate: trainer.accreditationDate
    });
  }

  cancelEdit(): void {
    this.editingTrainerId = null;
    this.errorMessage = '';
    this.trainerForm.reset({
      name: '',
      specialization: '',
      trainingCenterId: null,
      accreditationStatus: 'Active',
      accreditationDate: ''
    });
  }

  withdrawAccreditation(trainer: Trainer): void {
    const confirmed = window.confirm(
      `Withdraw accreditation for "${trainer.name}"? This will hide the trainer from public pages.`
    );
    if (confirmed) {
      this.trainerService.withdrawAccreditation(trainer.id);
      this.statusMessage = `Accreditation withdrawn for "${trainer.name}".`;
      if (this.editingTrainerId === trainer.id) {
        this.cancelEdit();
      }
    }
  }
}