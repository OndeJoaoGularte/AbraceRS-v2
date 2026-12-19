import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JunteAdminComponent } from './junte-admin';

describe('JunteAdminComponent', () => {
  let component: JunteAdminComponent;
  let fixture: ComponentFixture<JunteAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JunteAdminComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(JunteAdminComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
