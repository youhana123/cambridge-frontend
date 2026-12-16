import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CenterNav } from '../../../components/center-nav/center-nav';
import { CenterContextService } from '../../../services/center-context.service';
import { StudentService } from '../../../services/student.service';
import { CourseService } from '../../../services/course.service';
import { TrainerService } from '../../../services/trainer.service';
import { CertificateService } from '../../../services/certificate.service';

@Component({
  selector: 'app-center-dashboard',
  standalone: true,
  imports: [RouterLink, CenterNav],
  templateUrl: './center-dashboard.html',
  styleUrl: './center-dashboard.css'
})
export class CenterDashboard {
  private readonly centerContext = inject(CenterContextService);
  private readonly studentService = inject(StudentService);
  private readonly courseService = inject(CourseService);
  private readonly trainerService = inject(TrainerService);
  private readonly certificateService = inject(CertificateService);

  readonly selectedCenter = this.centerContext.selectedCenter;

  readonly totalStudents = computed(() => {
    const id = this.centerContext.selectedCenterId();
    return id !== null ? this.studentService.getStudentsByCenter(id).length : 0;
  });

  readonly totalCourses = computed(() => {
    const id = this.centerContext.selectedCenterId();
    return id !== null ? this.courseService.getCoursesByCenter(id).length : 0;
  });

  readonly totalTrainers = computed(() => {
    const id = this.centerContext.selectedCenterId();
    return id !== null ? this.trainerService.trainers().filter((t) => t.trainingCenterId === id).length : 0;
  });

  readonly totalCertificates = computed(() => {
    const id = this.centerContext.selectedCenterId();
    return id !== null ? this.certificateService.getCertificatesByCenter(id).length : 0;
  });
}
