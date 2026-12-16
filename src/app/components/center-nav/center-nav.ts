import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CenterContextService } from '../../services/center-context.service';

@Component({
  selector: 'app-center-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './center-nav.html',
  styleUrl: './center-nav.css'
})
export class CenterNav {
  private readonly centerContext = inject(CenterContextService);
  readonly selectedCenter = this.centerContext.selectedCenter;
}
