import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { BlogFeaturedComponent } from './blog-featured';

describe('BlogFeaturedComponent', () => {
  let component: BlogFeaturedComponent;
  let fixture: ComponentFixture<BlogFeaturedComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogFeaturedComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(BlogFeaturedComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
