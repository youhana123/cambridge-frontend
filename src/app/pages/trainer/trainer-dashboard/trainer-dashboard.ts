import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TrainerNav } from '../../../components/trainer-nav/trainer-nav';
import { TrainerContextService } from '../../../services/trainer-context.service';
import { TrainingCenterService } from '../../../services/training-center.service';
import { CourseService } from '../../../services/course.service';
import { CertificateService } from '../../../services/certificate.service';

@Component({
  selector: 'app-trainer-dashboard',
  standalone: true,
  imports: [RouterLink, TrainerNav],
  templateUrl: './trainer-dashboard.html',
  styleUrl: './trainer-dashboard.css'
})
export class TrainerDashboard {
  private readonly trainerContext = inject(TrainerContextService);
  private readonly centerService = inject(TrainingCenterService);
  private readonly courseService = inject(CourseService);
  private readonly certificateService = inject(CertificateService);

  readonly trainer = this.trainerContext.selectedTrainer;

  readonly centerName = computed(() => {
    const t = this.trainer();
    return t ? this.centerService.getCenterById(t.trainingCenterId)?.name ?? 'Unknown Center' : '';
  });

  readonly totalCourses = computed(() => {
    const id = this.trainerContext.selectedTrainerId();
    return id !== null ? this.courseService.getCoursesByTrainer(id).length : 0;
  });

  readonly totalCertificates = computed(() => {
    const id = this.trainerContext.selectedTrainerId();
    return id !== null ? this.certificateService.getCertificatesByTrainer(id).length : 0;
  });

  readonly totalStudents = computed(() => {
    const id = this.trainerContext.selectedTrainerId();
    if (id === null) return 0;
    const certs = this.certificateService.getCertificatesByTrainer(id);
    return new Set(certs.map((c) => c.studentId)).size;
  });
}
