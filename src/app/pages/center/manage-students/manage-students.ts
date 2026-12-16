import { Component, computed, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CenterNav } from '../../../components/center-nav/center-nav';
import { Student } from '../../../models/student.model';
import { CenterContextService } from '../../../services/center-context.service';
import { StudentService } from '../../../services/student.service';

@Component({
  selector: 'app-manage-students',
  standalone: true,
  imports: [ReactiveFormsModule, CenterNav],
  templateUrl: './manage-students.html',
  styleUrl: './manage-students.css'
})
export class ManageStudents {
  private readonly centerContext = inject(CenterContextService);
  private readonly studentService = inject(StudentService);

  readonly selectedCenterId = this.centerContext.selectedCenterId;
  searchTerm = '';
  editingStudentId: number | null = null;
  statusMessage = '';

  studentForm = new FormGroup({
    fullName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    phone: new FormControl('', { nonNullable: true, validators: [Validators.required] })
  });

  readonly centerStudents = computed(() => {
    const id = this.selectedCenterId();
    return id !== null ? this.studentService.getStudentsByCenter(id) : [];
  });

  onSearch(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value;
  }

  get filteredStudents(): Student[] {
    const query = this.searchTerm.trim().toLowerCase();
    return this.centerStudents().filter((s) => s.fullName.toLowerCase().includes(query));
  }

  onSubmit(): void {
    const centerId = this.selectedCenterId();
    if (centerId === null || this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }
    const raw = this.studentForm.getRawValue();
    if (this.editingStudentId !== null) {
      this.studentService.updateStudent({ id: this.editingStudentId, ...raw, trainingCenterId: centerId });
      this.statusMessage = 'Student updated successfully.';
      this.cancelEdit();
    } else {
      this.studentService.addStudent({ ...raw, trainingCenterId: centerId });
      this.statusMessage = 'Student added successfully.';
      this.studentForm.reset({ fullName: '', email: '', phone: '' });
    }
  }

  startEdit(student: Student): void {
    this.editingStudentId = student.id;
    this.statusMessage = '';
    this.studentForm.setValue({ fullName: student.fullName, email: student.email, phone: student.phone });
  }

  cancelEdit(): void {
    this.editingStudentId = null;
    this.studentForm.reset({ fullName: '', email: '', phone: '' });
  }

  removeStudent(student: Student): void {
    const centerId = this.selectedCenterId();
    if (centerId !== null && window.confirm(`Remove student "${student.fullName}"?`)) {
      this.studentService.removeStudent(student.id, centerId);
      this.statusMessage = `Student "${student.fullName}" removed.`;
      if (this.editingStudentId === student.id) {
        this.cancelEdit();
      }
    }
  }
}
