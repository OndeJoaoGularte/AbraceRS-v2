import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JunteSelectionComponent } from './junte-selection';

describe('JunteSelectionComponent', () => {
  let component: JunteSelectionComponent;
  let fixture: ComponentFixture<JunteSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JunteSelectionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(JunteSelectionComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
