import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { AtuamosProjectsComponent } from './atuamos-projects';

describe('AtuamosProjectsComponent', () => {
  let component: AtuamosProjectsComponent;
  let fixture: ComponentFixture<AtuamosProjectsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtuamosProjectsComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(AtuamosProjectsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
