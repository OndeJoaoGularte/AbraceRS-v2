import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComoAtuamosComponent } from './como-atuamos';

describe('ComoAtuamosComponent', () => {
  let component: ComoAtuamosComponent;
  let fixture: ComponentFixture<ComoAtuamosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComoAtuamosComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ComoAtuamosComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
