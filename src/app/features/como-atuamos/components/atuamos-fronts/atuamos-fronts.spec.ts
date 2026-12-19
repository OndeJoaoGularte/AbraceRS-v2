import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtuamosFrontsComponent } from './atuamos-fronts';

describe('AtuamosFrontsComponent', () => {
  let component: AtuamosFrontsComponent;
  let fixture: ComponentFixture<AtuamosFrontsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtuamosFrontsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AtuamosFrontsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
