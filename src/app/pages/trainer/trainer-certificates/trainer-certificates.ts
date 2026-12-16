import { Component, computed, inject } from '@angular/core';
import { TrainerNav } from '../../../components/trainer-nav/trainer-nav';
import { TrainerContextService } from '../../../services/trainer-context.service';
import { CertificateService } from '../../../services/certificate.service';
import { CourseService } from '../../../services/course.service';
import { StudentService } from '../../../services/student.service';

@Component({
  selector: 'app-trainer-certificates',
  standalone: true,
  imports: [TrainerNav],
  templateUrl: './trainer-certificates.html',
  styleUrl: './trainer-certificates.css'
})
export class TrainerCertificates {
  private readonly trainerContext = inject(TrainerContextService);
  private readonly certificateService = inject(CertificateService);
  private readonly courseService = inject(CourseService);
  private readonly studentService = inject(StudentService);

  readonly certificates = computed(() => {
    const id = this.trainerContext.selectedTrainerId();
    return id !== null ? this.certificateService.getCertificatesByTrainer(id) : [];
  });

  getCourseTitle(id: number): string {
    return this.courseService.getCourseById(id)?.title ?? 'Unknown Course';
  }

  getStudentName(id: number): string {
    return this.studentService.getStudentById(id)?.fullName ?? 'Unknown Student';
  }
}
