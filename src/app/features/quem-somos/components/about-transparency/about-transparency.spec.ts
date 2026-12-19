import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AboutTransparencyComponent } from './about-transparency';

describe('AboutTransparencyComponent', () => {
  let component: AboutTransparencyComponent;
  let fixture: ComponentFixture<AboutTransparencyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutTransparencyComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AboutTransparencyComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
