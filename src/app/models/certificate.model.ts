export interface CertificateRequest {
  id: number;
  trainingCenterId: number;
  courseId: number;
  studentIds: number[];
  requestedAt: string;
}

export interface Certificate {
  id: number;
  requestId: number;
  trainingCenterId: number;
  courseId: number;
  studentId: number;
  status: string;
  createdAt: string;
}

export interface CertificateStatusHistory {
  id: number;
  certificateId: number;
  actorType: string;
  previousStatus: string;
  newStatus: string;
  changedAt: string;
}
