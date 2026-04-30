import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WatchedPagePage } from './watched-page.page';

describe('WatchedPagePage', () => {
  let component: WatchedPagePage;
  let fixture: ComponentFixture<WatchedPagePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(WatchedPagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
