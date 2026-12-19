import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutAnswerComponent } from './about-answer';

describe('AboutAnswerComponent', () => {
  let component: AboutAnswerComponent;
  let fixture: ComponentFixture<AboutAnswerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutAnswerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AboutAnswerComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
