import { Component, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { TrainingCenterService } from '../../../services/training-center.service';
import { TrainerService } from '../../../services/trainer.service';

function passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  if (password && confirm && password !== confirm) {
    return { passwordMismatch: true };
  }
  return null;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  private readonly authService = inject(AuthService);
  private readonly centerService = inject(TrainingCenterService);
  private readonly trainerService = inject(TrainerService);

  readonly centers = this.centerService.centers;
  readonly trainers = this.trainerService.trainers;

  statusMessage = '';
  errorMessage = '';

  registerForm = new FormGroup(
    {
      username: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(8)] }),
      confirmPassword: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      role: new FormControl<'TrainingCenter' | 'Trainer'>('TrainingCenter', {
        nonNullable: true,
        validators: [Validators.required]
      }),
      trainingCenterId: new FormControl<number | null>(null),
      trainerId: new FormControl<number | null>(null)
    },
    { validators: passwordMatchValidator }
  );

  onSubmit(): void {
    this.statusMessage = '';
    this.errorMessage = '';

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    const raw = this.registerForm.getRawValue();
    const result = this.authService.register({
      username: raw.username,
      password: raw.password,
      role: raw.role,
      trainingCenterId: raw.role === 'TrainingCenter' ? Number(raw.trainingCenterId) : undefined,
      trainerId: raw.role === 'Trainer' ? Number(raw.trainerId) : undefined
    });

    if (!result.success) {
      this.errorMessage = result.message;
      return;
    }

    this.statusMessage = result.message;
    this.registerForm.reset({
      username: '',
      password: '',
      confirmPassword: '',
      role: 'TrainingCenter',
      trainingCenterId: null,
      trainerId: null
    });
  }
}
