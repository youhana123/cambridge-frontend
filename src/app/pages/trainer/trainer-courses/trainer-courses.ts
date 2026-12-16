import { Component, computed, inject } from '@angular/core';
import { TrainerNav } from '../../../components/trainer-nav/trainer-nav';
import { TrainerContextService } from '../../../services/trainer-context.service';
import { CourseService } from '../../../services/course.service';

@Component({
  selector: 'app-trainer-courses',
  standalone: true,
  imports: [TrainerNav],
  templateUrl: './trainer-courses.html',
  styleUrl: './trainer-courses.css'
})
export class TrainerCourses {
  private readonly trainerContext = inject(TrainerContextService);
  private readonly courseService = inject(CourseService);

  readonly courses = computed(() => {
    const id = this.trainerContext.selectedTrainerId();
    return id !== null ? this.courseService.getCoursesByTrainer(id) : [];
  });
}
