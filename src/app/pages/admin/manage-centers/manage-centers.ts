import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminNav } from '../../../components/admin-nav/admin-nav';
import { TrainingCenter } from '../../../models/training-center.model';
import { TrainingCenterService } from '../../../services/training-center.service';

@Component({
  selector: 'app-manage-centers',
  standalone: true,
  imports: [ReactiveFormsModule, AdminNav],
  templateUrl: './manage-centers.html',
  styleUrl: './manage-centers.css'
})
export class ManageCenters {
  private readonly centerService = inject(TrainingCenterService);

  readonly centers = this.centerService.centers;
  editingCenterId: number | null = null;
  statusMessage = '';

  centerForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    location: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    description: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    accreditationStatus: new FormControl('Active', { nonNullable: true, validators: [Validators.required] }),
    accreditationDate: new FormControl('', { nonNullable: true, validators: [Validators.required] })
  });

  onSubmit(): void {
    if (this.centerForm.invalid) {
      this.centerForm.markAllAsTouched();
      return;
    }

    const formValue = this.centerForm.getRawValue();

    if (this.editingCenterId !== null) {
      this.centerService.updateCenter({
        id: this.editingCenterId,
        ...formValue
      });
      this.statusMessage = 'Training center updated successfully.';
      this.cancelEdit();
    } else {
      this.centerService.addCenter(formValue);
      this.statusMessage = 'Training center added successfully.';
      this.centerForm.reset({
        name: '',
        location: '',
        description: '',
        accreditationStatus: 'Active',
        accreditationDate: ''
      });
    }
  }

  startEdit(center: TrainingCenter): void {
    this.editingCenterId = center.id;
    this.statusMessage = '';
    this.centerForm.setValue({
      name: center.name,
      location: center.location,
      description: center.description,
      accreditationStatus: center.accreditationStatus,
      accreditationDate: center.accreditationDate
    });
  }

  cancelEdit(): void {
    this.editingCenterId = null;
    this.centerForm.reset({
      name: '',
      location: '',
      description: '',
      accreditationStatus: 'Active',
      accreditationDate: ''
    });
  }

  withdrawAccreditation(center: TrainingCenter): void {
    const confirmed = window.confirm(
      `Withdraw accreditation for "${center.name}"? This will hide the center and its trainers from public pages.`
    );
    if (confirmed) {
      this.centerService.withdrawAccreditation(center.id);
      this.statusMessage = `Accreditation withdrawn for "${center.name}".`;
      if (this.editingCenterId === center.id) {
        this.cancelEdit();
      }
    }
  }
}