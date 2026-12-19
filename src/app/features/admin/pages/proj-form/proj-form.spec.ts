import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ProjFormComponent } from './proj-form';

describe('ProjFormComponent', () => {
  let component: ProjFormComponent;
  let fixture: ComponentFixture<ProjFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjFormComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjFormComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
