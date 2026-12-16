import { Component, computed, inject } from '@angular/core';
import { TrainerNav } from '../../../components/trainer-nav/trainer-nav';
import { Student } from '../../../models/student.model';
import { TrainerContextService } from '../../../services/trainer-context.service';
import { CertificateService } from '../../../services/certificate.service';
import { StudentService } from '../../../services/student.service';

@Component({
  selector: 'app-trainer-students',
  standalone: true,
  imports: [TrainerNav],
  templateUrl: './trainer-students.html',
  styleUrl: './trainer-students.css'
})
export class TrainerStudents {
  private readonly trainerContext = inject(TrainerContextService);
  private readonly certificateService = inject(CertificateService);
  private readonly studentService = inject(StudentService);

  readonly students = computed<Student[]>(() => {
    const id = this.trainerContext.selectedTrainerId();
    if (id === null) return [];
    const certs = this.certificateService.getCertificatesByTrainer(id);
    const uniqueStudentIds = Array.from(new Set(certs.map((c) => c.studentId)));
    return uniqueStudentIds
      .map((studentId) => this.studentService.getStudentById(studentId))
      .filter((s): s is Student => s !== undefined);
  });
}
