import { Injectable, inject, signal } from '@angular/core';
import {
  Certificate,
  CertificateRequest,
  CertificateStatusHistory
} from '../models/certificate.model';
import { CourseService } from './course.service';
import { StudentService } from './student.service';
import { TrainingCenterService } from './training-center.service';

export const CERTIFICATE_STATUSES = [
  'Submitted',
  'Received',
  'Preparing',
  'Ready for Collection',
  'Collected',
  'Completed'
] as const;

@Injectable({ providedIn: 'root' })
export class CertificateService {
  private readonly centerService = inject(TrainingCenterService);
  private readonly courseService = inject(CourseService);
  private readonly studentService = inject(StudentService);

  private readonly requestsSignal = signal<CertificateRequest[]>([
    {
      id: 1,
      trainingCenterId: 1,
      courseId: 1,
      studentIds: [1, 2],
      requestedAt: '2026-03-20T10:00:00Z'
    }
  ]);

  private readonly certificatesSignal = signal<Certificate[]>([
    {
      id: 1,
      requestId: 1,
      trainingCenterId: 1,
      courseId: 1,
      studentId: 1,
      status: 'Submitted',
      createdAt: '2026-03-20T10:00:00Z'
    },
    {
      id: 2,
      requestId: 1,
      trainingCenterId: 1,
      courseId: 1,
      studentId: 2,
      status: 'Ready for Collection',
      createdAt: '2026-03-20T10:00:00Z'
    }
  ]);

  private readonly historySignal = signal<CertificateStatusHistory[]>([
    {
      id: 1,
      certificateId: 2,
      actorType: 'Admin',
      previousStatus: 'Submitted',
      newStatus: 'Received',
      changedAt: '2026-03-21T09:00:00Z'
    },
    {
      id: 2,
      certificateId: 2,
      actorType: 'Admin',
      previousStatus: 'Received',
      newStatus: 'Preparing',
      changedAt: '2026-03-22T11:30:00Z'
    },
    {
      id: 3,
      certificateId: 2,
      actorType: 'Admin',
      previousStatus: 'Preparing',
      newStatus: 'Ready for Collection',
      changedAt: '2026-03-23T14:15:00Z'
    }
  ]);

  readonly requests = this.requestsSignal.asReadonly();
  readonly certificates = this.certificatesSignal.asReadonly();
  readonly history = this.historySignal.asReadonly();

  getRequestsByCenter(centerId: number): CertificateRequest[] {
    return this.requestsSignal().filter((req) => req.trainingCenterId === centerId);
  }

  getCertificatesByRequest(requestId: number): Certificate[] {
    return this.certificatesSignal().filter((cert) => cert.requestId === requestId);
  }

  getCertificatesByCenter(centerId: number): Certificate[] {
    return this.certificatesSignal().filter((cert) => cert.trainingCenterId === centerId);
  }

  getCertificatesByTrainer(trainerId: number): Certificate[] {
    const trainerCourseIds = new Set(
      this.courseService.getCoursesByTrainer(trainerId).map((course) => course.id)
    );
    return this.certificatesSignal().filter((cert) => trainerCourseIds.has(cert.courseId));
  }

  getHistoryByCertificate(certificateId: number): CertificateStatusHistory[] {
    return this.historySignal().filter((item) => item.certificateId === certificateId);
  }

  createRequest(
    trainingCenterId: number,
    courseId: number,
    studentIds: number[]
  ): { success: boolean; message: string } {
    const center = this.centerService.getCenterById(trainingCenterId);
    if (!center) {
      return { success: false, message: 'Invalid training center.' };
    }

    const course = this.courseService.getCourseById(courseId);
    if (!course || course.trainingCenterId !== trainingCenterId) {
      return { success: false, message: 'Selected course does not belong to this training center.' };
    }

    if (!studentIds || studentIds.length === 0) {
      return { success: false, message: 'Select at least one student.' };
    }

    const uniqueIds = new Set(studentIds);
    if (uniqueIds.size !== studentIds.length) {
      return { success: false, message: 'Duplicate student selections are not allowed.' };
    }

    for (const studentId of studentIds) {
      const student = this.studentService.getStudentById(studentId);
      if (!student || student.trainingCenterId !== trainingCenterId) {
        return { success: false, message: 'All selected students must belong to this training center.' };
      }
    }

    const now = new Date().toISOString();
    const currentRequests = this.requestsSignal();
    const nextRequestId = currentRequests.length > 0 ? Math.max(...currentRequests.map((r) => r.id)) + 1 : 1;

    const newRequest: CertificateRequest = {
      id: nextRequestId,
      trainingCenterId,
      courseId,
      studentIds: [...studentIds],
      requestedAt: now
    };

    const currentCerts = this.certificatesSignal();
    let nextCertId = currentCerts.length > 0 ? Math.max(...currentCerts.map((c) => c.id)) + 1 : 1;

    const generatedCerts: Certificate[] = studentIds.map((studentId) => ({
      id: nextCertId++,
      requestId: nextRequestId,
      trainingCenterId,
      courseId,
      studentId,
      status: 'Submitted',
      createdAt: now
    }));

    this.requestsSignal.update((list) => [...list, newRequest]);
    this.certificatesSignal.update((list) => [...list, ...generatedCerts]);

    return {
      success: true,
      message: `Certificate request #${nextRequestId} created with ${generatedCerts.length} certificate(s).`
    };
  }

  getNextAllowedStatus(currentStatus: string, actorType: 'Admin' | 'TrainingCenter'): string | null {
    if (actorType === 'Admin') {
      if (currentStatus === 'Submitted') return 'Received';
      if (currentStatus === 'Received') return 'Preparing';
      if (currentStatus === 'Preparing') return 'Ready for Collection';
      if (currentStatus === 'Collected') return 'Completed';
      return null;
    }
    if (actorType === 'TrainingCenter') {
      if (currentStatus === 'Ready for Collection') return 'Collected';
      return null;
    }
    return null;
  }

  advanceStatus(
    certificateId: number,
    targetStatus: string,
    actorType: 'Admin' | 'TrainingCenter',
    actorCenterId?: number
  ): { success: boolean; message: string } {
    const cert = this.certificatesSignal().find((c) => c.id === certificateId);
    if (!cert) {
      return { success: false, message: 'Certificate not found.' };
    }

    if (actorType === 'TrainingCenter' && cert.trainingCenterId !== actorCenterId) {
      return { success: false, message: 'Unauthorized: certificate belongs to another center.' };
    }

    const allowedNext = this.getNextAllowedStatus(cert.status, actorType);
    if (!allowedNext || allowedNext !== targetStatus) {
      return {
        success: false,
        message: `Invalid status transition from "${cert.status}" to "${targetStatus}" for ${actorType}.`
      };
    }

    const previousStatus = cert.status;
    this.certificatesSignal.update((list) =>
      list.map((item) => (item.id === certificateId ? { ...item, status: targetStatus } : item))
    );

    const currentHistory = this.historySignal();
    const nextHistoryId = currentHistory.length > 0 ? Math.max(...currentHistory.map((h) => h.id)) + 1 : 1;
    const entry: CertificateStatusHistory = {
      id: nextHistoryId,
      certificateId,
      actorType,
      previousStatus,
      newStatus: targetStatus,
      changedAt: new Date().toISOString()
    };
    this.historySignal.update((list) => [...list, entry]);

    return {
      success: true,
      message: `Certificate #${certificateId} updated to "${targetStatus}".`
    };
  }
}
