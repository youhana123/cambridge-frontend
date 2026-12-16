import { Component, computed, effect, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { CenterNav } from '../../../components/center-nav/center-nav';
import { Course } from '../../../models/course.model';
import { CenterContextService } from '../../../services/center-context.service';
import { CourseService } from '../../../services/course.service';
import { TrainerService } from '../../../services/trainer.service';

function dateRangeValidator(group: AbstractControl): ValidationErrors | null {
  const start = group.get('startDate')?.value;
  const end = group.get('endDate')?.value;
  if (start && end && end < start) {
    return { invalidDateRange: true };
  }
  return null;
}

@Component({
  selector: 'app-manage-courses',
  standalone: true,
  imports: [ReactiveFormsModule, CenterNav],
  templateUrl: './manage-courses.html',
  styleUrl: './manage-courses.css'
})
export class ManageCourses {
  private readonly centerContext = inject(CenterContextService);
  private readonly courseService = inject(CourseService);
  private readonly trainerService = inject(TrainerService);

  readonly selectedCenterId = this.centerContext.selectedCenterId;
  searchTerm = '';
  editingCourseId: number | null = null;
  statusMessage = '';
  errorMessage = '';

  courseForm = new FormGroup(
    {
      title: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      description: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      trainerId: new FormControl<number | null>(null, { validators: [Validators.required] }),
      trainingHours: new FormControl<number>(1, { nonNullable: true, validators: [Validators.required, Validators.min(1)] }),
      startDate: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
      endDate: new FormControl('', { nonNullable: true, validators: [Validators.required] })
    },
    { validators: dateRangeValidator }
  );

  readonly centerCourses = computed(() => {
    const id = this.selectedCenterId();
    return id !== null ? this.courseService.getCoursesByCenter(id) : [];
  });

  readonly centerTrainers = computed(() => {
    const id = this.selectedCenterId();
    return id !== null
      ? this.trainerService.trainers().filter((t) => t.trainingCenterId === id)
      : [];
  });

  constructor() {
    effect(() => {
      this.selectedCenterId();
      this.cancelEdit();
      this.statusMessage = '';
      this.errorMessage = '';
    });
  }

  onSearch(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value;
  }

  getTrainerName(trainerId: number): string {
    return this.trainerService.getTrainerById(trainerId)?.name ?? 'Unknown Trainer';
  }

  get filteredCourses(): Course[] {
    const query = this.searchTerm.trim().toLowerCase();
    return this.centerCourses().filter((course) =>
      course.title.toLowerCase().includes(query)
    );
  }

  onSubmit(): void {
    this.errorMessage = '';
    const centerId = this.selectedCenterId();
    if (centerId === null) {
      return;
    }
    if (this.courseForm.invalid) {
      this.courseForm.markAllAsTouched();
      return;
    }

    const raw = this.courseForm.getRawValue();
    const trainerId = Number(raw.trainerId);
    const trainer = this.trainerService.getTrainerById(trainerId);

    if (!trainer || trainer.trainingCenterId !== centerId) {
      this.errorMessage = 'Selected trainer does not belong to the active training center.';
      return;
    }

    const payload = {
      title: raw.title,
      description: raw.description,
      trainingCenterId: centerId,
      trainerId,
      trainingHours: Number(raw.trainingHours),
      startDate: raw.startDate,
      endDate: raw.endDate
    };

    if (this.editingCourseId !== null) {
      const updated = this.courseService.updateCourse({
        id: this.editingCourseId,
        ...payload
      });
      if (updated) {
        this.statusMessage = 'Course updated successfully.';
        this.cancelEdit();
      } else {
        this.errorMessage = 'Unable to update course. Check trainer, hours, and dates.';
      }
    } else {
      const added = this.courseService.addCourse(payload);
      if (added) {
        this.statusMessage = 'Course added successfully.';
        this.courseForm.reset({
          title: '',
          description: '',
          trainerId: null,
          trainingHours: 1,
          startDate: '',
          endDate: ''
        });
      } else {
        this.errorMessage = 'Unable to add course. Check trainer, hours, and dates.';
      }
    }
  }

  startEdit(course: Course): void {
    if (course.trainingCenterId !== this.selectedCenterId()) {
      return;
    }
    this.editingCourseId = course.id;
    this.statusMessage = '';
    this.errorMessage = '';
    this.courseForm.setValue({
      title: course.title,
      description: course.description,
      trainerId: course.trainerId,
      trainingHours: course.trainingHours,
      startDate: course.startDate,
      endDate: course.endDate
    });
  }

  cancelEdit(): void {
    this.editingCourseId = null;
    this.errorMessage = '';
    this.courseForm.reset({
      title: '',
      description: '',
      trainerId: null,
      trainingHours: 1,
      startDate: '',
      endDate: ''
    });
  }

  removeCourse(course: Course): void {
    const centerId = this.selectedCenterId();
    if (centerId === null || course.trainingCenterId !== centerId) {
      return;
    }
    const confirmed = window.confirm(`Remove course "${course.title}"?`);
    if (confirmed) {
      this.courseService.removeCourse(course.id, centerId);
      this.statusMessage = `Course "${course.title}" removed.`;
      if (this.editingCourseId === course.id) {
        this.cancelEdit();
      }
    }
  }
}