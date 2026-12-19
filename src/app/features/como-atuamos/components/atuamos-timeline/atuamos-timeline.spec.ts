import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtuamosTimelineComponent } from './atuamos-timeline';

describe('AtuamosTimelineComponent', () => {
  let component: AtuamosTimelineComponent;
  let fixture: ComponentFixture<AtuamosTimelineComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtuamosTimelineComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AtuamosTimelineComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
