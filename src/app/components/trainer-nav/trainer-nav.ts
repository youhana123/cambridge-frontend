import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TrainerContextService } from '../../services/trainer-context.service';

@Component({
  selector: 'app-trainer-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './trainer-nav.html',
  styleUrl: './trainer-nav.css'
})
export class TrainerNav {
  private readonly trainerContext = inject(TrainerContextService);
  readonly selectedTrainer = this.trainerContext.selectedTrainer;
}
