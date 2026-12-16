import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CenterNav } from './center-nav';

describe('CenterNav', () => {
  let component: CenterNav;
  let fixture: ComponentFixture<CenterNav>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CenterNav]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CenterNav);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
