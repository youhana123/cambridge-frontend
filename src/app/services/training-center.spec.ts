import { TestBed } from '@angular/core/testing';

import { TrainingCenter } from './training-center';

describe('TrainingCenter', () => {
  let service: TrainingCenter;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TrainingCenter);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
