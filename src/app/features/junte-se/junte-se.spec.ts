import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { JunteSeComponent } from './junte-se';

describe('JunteSeComponent', () => {
  let component: JunteSeComponent;
  let fixture: ComponentFixture<JunteSeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JunteSeComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(JunteSeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
