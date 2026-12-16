import { Component, computed, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CenterNav } from '../../../components/center-nav/center-nav';
import { Certificate } from '../../../models/certificate.model';
import { CenterContextService } from '../../../services/center-context.service';
import { CourseService } from '../../../services/course.service';
import { StudentService } from '../../../services/student.service';
import { CertificateService } from '../../../services/certificate.service';

@Component({
  selector: 'app-center-certificates',
  standalone: true,
  imports: [ReactiveFormsModule, CenterNav],
  templateUrl: './center-certificates.html',
  styleUrl: './center-certificates.css'
})
export class CenterCertificates {
  private readonly centerContext = inject(CenterContextService);
  private readonly courseService = inject(CourseService);
  private readonly studentService = inject(StudentService);
  private readonly certificateService = inject(CertificateService);

  readonly selectedCenterId = this.centerContext.selectedCenterId;

  readonly courses = computed(() => {
    const id = this.selectedCenterId();
    return id !== null ? this.courseService.getCoursesByCenter(id) : [];
  });

  readonly students = computed(() => {
    const id = this.selectedCenterId();
    return id !== null ? this.studentService.getStudentsByCenter(id) : [];
  });

  readonly requests = computed(() => {
    const id = this.selectedCenterId();
    return id !== null ? this.certificateService.getRequestsByCenter(id) : [];
  });

  readonly certificates = computed(() => {
    const id = this.selectedCenterId();
    return id !== null ? this.certificateService.getCertificatesByCenter(id) : [];
  });

  selectedStudentIds: number[] = [];
  statusMessage = '';
  errorMessage = '';

  requestForm = new FormGroup({
    courseId: new FormControl<number | null>(null, { validators: [Validators.required] })
  });

  toggleStudent(studentId: number, event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) {
      if (!this.selectedStudentIds.includes(studentId)) {
        this.selectedStudentIds = [...this.selectedStudentIds, studentId];
      }
    } else {
      this.selectedStudentIds = this.selectedStudentIds.filter((id) => id !== studentId);
    }
  }

  onSubmit(): void {
    this.statusMessage = '';
    this.errorMessage = '';
    const centerId = this.selectedCenterId();
    if (centerId === null) {
      return;
    }
    if (this.requestForm.invalid) {
      this.requestForm.markAllAsTouched();
      return;
    }
    const courseId = Number(this.requestForm.controls.courseId.value);
    const result = this.certificateService.createRequest(centerId, courseId, this.selectedStudentIds);
    if (!result.success) {
      this.errorMessage = result.message;
      return;
    }
    this.statusMessage = result.message;
    this.requestForm.reset({ courseId: null });
    this.selectedStudentIds = [];
  }

  confirmCollection(cert: Certificate): void {
    this.statusMessage = '';
    this.errorMessage = '';
    const centerId = this.selectedCenterId();
    if (centerId === null) {
      return;
    }
    const result = this.certificateService.advanceStatus(cert.id, 'Collected', 'TrainingCenter', centerId);
    if (result.success) {
      this.statusMessage = result.message;
    } else {
      this.errorMessage = result.message;
    }
  }

  getCourseTitle(id: number): string {
    return this.courseService.getCourseById(id)?.title ?? 'Unknown Course';
  }

  getStudentName(id: number): string {
    return this.studentService.getStudentById(id)?.fullName ?? 'Unknown Student';
  }
}
