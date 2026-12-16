import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PointsService {
  private readonly certificateWeightSignal = signal<number>(10);
  private readonly hourWeightSignal = signal<number>(2);

  readonly certificateWeight = this.certificateWeightSignal.asReadonly();
  readonly hourWeight = this.hourWeightSignal.asReadonly();

  updateWeights(certificateWeight: number, hourWeight: number): boolean {
    if (certificateWeight < 0 || hourWeight < 0) {
      return false;
    }
    this.certificateWeightSignal.set(certificateWeight);
    this.hourWeightSignal.set(hourWeight);
    return true;
  }

  calculatePoints(certificateCount: number, trainingHours: number): number {
    return (
      certificateCount * this.certificateWeightSignal() +
      trainingHours * this.hourWeightSignal()
    );
  }
}
