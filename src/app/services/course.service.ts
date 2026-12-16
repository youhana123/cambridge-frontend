import { Injectable, inject, signal } from '@angular/core';
import { Course } from '../models/course.model';
import { COURSES } from '../data/courses.data';
import { TrainingCenterService } from './training-center.service';
import { TrainerService } from './trainer.service';

@Injectable({ providedIn: 'root' })
export class CourseService {
  private readonly centerService = inject(TrainingCenterService);
  private readonly trainerService = inject(TrainerService);
  private readonly coursesSignal = signal<Course[]>([...COURSES]);

  readonly courses = this.coursesSignal.asReadonly();

  getAllCourses(): Course[] {
    return this.coursesSignal();
  }

  getCoursesByCenter(centerId: number): Course[] {
    return this.coursesSignal().filter((course) => course.trainingCenterId === centerId);
  }

  getCoursesByTrainer(trainerId: number): Course[] {
    return this.coursesSignal().filter((course) => course.trainerId === trainerId);
  }

  getCourseById(id: number): Course | undefined {
    return this.coursesSignal().find((course) => course.id === id);
  }

  private isValidCourse(course: Omit<Course, 'id'>): boolean {
    const center = this.centerService.getCenterById(course.trainingCenterId);
    const trainer = this.trainerService.getTrainerById(course.trainerId);
    if (!center || !trainer || trainer.trainingCenterId !== course.trainingCenterId) {
      return false;
    }
    if (course.trainingHours <= 0 || !course.startDate || !course.endDate || course.endDate < course.startDate) {
      return false;
    }
    return true;
  }

  addCourse(courseData: Omit<Course, 'id'>): Course | null {
    if (!this.isValidCourse(courseData)) {
      return null;
    }
    const current = this.coursesSignal();
    const nextId = current.length > 0 ? Math.max(...current.map((c) => c.id)) + 1 : 1;
    const newCourse: Course = { id: nextId, ...courseData };
    this.coursesSignal.update((list) => [...list, newCourse]);
    return newCourse;
  }

  updateCourse(updatedCourse: Course): boolean {
    const existing = this.getCourseById(updatedCourse.id);
    if (!existing || existing.trainingCenterId !== updatedCourse.trainingCenterId || !this.isValidCourse(updatedCourse)) {
      return false;
    }
    this.coursesSignal.update((list) =>
      list.map((course) => (course.id === updatedCourse.id ? { ...updatedCourse } : course))
    );
    return true;
  }

  removeCourse(id: number, centerId: number): boolean {
    const existing = this.getCourseById(id);
    if (!existing || existing.trainingCenterId !== centerId) {
      return false;
    }
    this.coursesSignal.update((list) => list.filter((course) => course.id !== id));
    return true;
  }
}
