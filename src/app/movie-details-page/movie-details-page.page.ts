import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Movie } from '../services/movie.service';
import { ListStorageService } from '../services/list-storage.service';
import { arrowBack } from 'ionicons/icons';
import { addIcons } from 'ionicons';
@Component({
  selector: 'app-movie-details-page',
  templateUrl: './movie-details-page.page.html',
  styleUrls: ['./movie-details-page.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class MovieDetailsPagePage implements OnInit {
  movieId!: string;

  constructor(private lists: ListStorageService) {
    addIcons({arrowBack});
  };

  movie: Movie | null = null;

  ngOnInit() {
    this.movie = localStorage.getItem("selectedMovie") ? JSON.parse(localStorage.getItem("selectedMovie")!) : null;
  }

  addToWatchlist() {
    if (!this.movie) return;
    this.lists.addToWatchlist(this.movie);
  }

  addToWatched() {
    if (!this.movie) return;
    this.lists.addToWatched(this.movie);
  }

  goBack() {
    window.history.back();
  }
}
