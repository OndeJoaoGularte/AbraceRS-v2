import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JunteFormComponent } from './junte-form';

describe('JunteFormComponent', () => {
  let component: JunteFormComponent;
  let fixture: ComponentFixture<JunteFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JunteFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(JunteFormComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
