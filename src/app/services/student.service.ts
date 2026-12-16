import { Injectable, inject, signal } from '@angular/core';
import { Student } from '../models/student.model';
import { STUDENTS } from '../data/students.data';
import { TrainingCenterService } from './training-center.service';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private readonly centerService = inject(TrainingCenterService);
  private readonly studentsSignal = signal<Student[]>([...STUDENTS]);

  readonly students = this.studentsSignal.asReadonly();

  getAllStudents(): Student[] {
    return this.studentsSignal();
  }

  getStudentsByCenter(centerId: number): Student[] {
    return this.studentsSignal().filter((student) => student.trainingCenterId === centerId);
  }

  getStudentById(id: number): Student | undefined {
    return this.studentsSignal().find((student) => student.id === id);
  }

  addStudent(studentData: Omit<Student, 'id'>): Student | null {
    if (!this.centerService.getCenterById(studentData.trainingCenterId)) {
      return null;
    }
    const current = this.studentsSignal();
    const nextId = current.length > 0 ? Math.max(...current.map((s) => s.id)) + 1 : 1;
    const newStudent: Student = {
      id: nextId,
      ...studentData
    };
    this.studentsSignal.update((list) => [...list, newStudent]);
    return newStudent;
  }

  updateStudent(updatedStudent: Student): boolean {
    const existing = this.getStudentById(updatedStudent.id);
    if (!existing || existing.trainingCenterId !== updatedStudent.trainingCenterId) {
      return false;
    }
    if (!this.centerService.getCenterById(updatedStudent.trainingCenterId)) {
      return false;
    }
    this.studentsSignal.update((list) =>
      list.map((student) => (student.id === updatedStudent.id ? { ...updatedStudent } : student))
    );
    return true;
  }

  removeStudent(id: number, centerId: number): boolean {
    const existing = this.getStudentById(id);
    if (!existing || existing.trainingCenterId !== centerId) {
      return false;
    }
    this.studentsSignal.update((list) => list.filter((student) => student.id !== id));
    return true;
  }
}