import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { SupportersComponent } from './supporters';

describe('SupportersComponent', () => {
  let component: SupportersComponent;
  let fixture: ComponentFixture<SupportersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupportersComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(SupportersComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
