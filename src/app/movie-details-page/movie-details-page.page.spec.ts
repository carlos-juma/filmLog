import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MovieDetailsPagePage } from './movie-details-page.page';

describe('MovieDetailsPagePage', () => {
  let component: MovieDetailsPagePage;
  let fixture: ComponentFixture<MovieDetailsPagePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MovieDetailsPagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
