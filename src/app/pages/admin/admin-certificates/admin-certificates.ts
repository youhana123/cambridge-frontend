import { Component, inject } from '@angular/core';
import { AdminNav } from '../../../components/admin-nav/admin-nav';
import { Certificate, CertificateStatusHistory } from '../../../models/certificate.model';
import { CertificateService } from '../../../services/certificate.service';
import { TrainingCenterService } from '../../../services/training-center.service';
import { CourseService } from '../../../services/course.service';
import { StudentService } from '../../../services/student.service';

@Component({
  selector: 'app-admin-certificates',
  standalone: true,
  imports: [AdminNav],
  templateUrl: './admin-certificates.html',
  styleUrl: './admin-certificates.css'
})
export class AdminCertificates {
  private readonly certificateService = inject(CertificateService);
  private readonly centerService = inject(TrainingCenterService);
  private readonly courseService = inject(CourseService);
  private readonly studentService = inject(StudentService);

  readonly requests = this.certificateService.requests;
  selectedRequestId: number | null = 1;
  selectedHistoryCertId: number | null = null;
  statusMessage = '';
  errorMessage = '';

  getCenterName(id: number): string {
    return this.centerService.getCenterById(id)?.name ?? 'Unknown Center';
  }

  getCourseTitle(id: number): string {
    return this.courseService.getCourseById(id)?.title ?? 'Unknown Course';
  }

  getStudentName(id: number): string {
    return this.studentService.getStudentById(id)?.fullName ?? 'Unknown Student';
  }

  getRequestCertificates(requestId: number): Certificate[] {
    return this.certificateService.getCertificatesByRequest(requestId);
  }

  getNextAdminAction(status: string): string | null {
    return this.certificateService.getNextAllowedStatus(status, 'Admin');
  }

  selectRequest(requestId: number): void {
    this.selectedRequestId = requestId;
    this.selectedHistoryCertId = null;
    this.statusMessage = '';
    this.errorMessage = '';
  }

  advanceCertificate(cert: Certificate): void {
    this.statusMessage = '';
    this.errorMessage = '';
    const nextStatus = this.getNextAdminAction(cert.status);
    if (!nextStatus) {
      this.errorMessage = `No valid Admin action available for status "${cert.status}".`;
      return;
    }
    const result = this.certificateService.advanceStatus(cert.id, nextStatus, 'Admin');
    if (result.success) {
      this.statusMessage = result.message;
    } else {
      this.errorMessage = result.message;
    }
  }

  toggleHistory(certId: number): void {
    this.selectedHistoryCertId = this.selectedHistoryCertId === certId ? null : certId;
  }

  getHistory(certId: number): CertificateStatusHistory[] {
    return this.certificateService.getHistoryByCertificate(certId);
  }
}
