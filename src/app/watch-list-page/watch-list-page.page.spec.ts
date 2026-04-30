import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WatchListPagePage } from './watch-list-page.page';

describe('WatchListPagePage', () => {
  let component: WatchListPagePage;
  let fixture: ComponentFixture<WatchListPagePage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(WatchListPagePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
