import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ListStorageService } from '../services/list-storage.service';
import { Movie } from '../services/movie.service';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [CommonModule, IonicModule]
})
export class Tab2Page {
  watchlist: Movie[] = [];

  constructor(private lists: ListStorageService) {}

  ionViewWillEnter() {
    this.refresh();
  }

  refresh() {
    this.watchlist = this.lists.getWatchlist();
  }

  remove(id: string) {
    this.lists.removeFromWatchlist(id);
    this.refresh();
  }

}
