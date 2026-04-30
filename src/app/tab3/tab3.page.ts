import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ListStorageService, WatchedMovie } from '../services/list-storage.service';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [CommonModule, IonicModule],
})
export class Tab3Page {
  watched: WatchedMovie[] = [];

  constructor(private lists: ListStorageService) {}

  ionViewWillEnter() {
    this.refresh();
  }

  refresh() {
    this.watched = this.lists.getWatched();
  }

  remove(id: string) {
    this.lists.removeFromWatched(id);
    this.refresh();
  }

  resetCount(id: string) {
    this.lists.resetWatchedCount(id);
    this.refresh();
  }
}
