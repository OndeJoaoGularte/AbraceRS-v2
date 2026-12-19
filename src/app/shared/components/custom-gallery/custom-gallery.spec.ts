import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomGalleryComponent } from './custom-gallery';

describe('CustomGalleryComponent', () => {
  let component: CustomGalleryComponent;
  let fixture: ComponentFixture<CustomGalleryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomGalleryComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomGalleryComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
