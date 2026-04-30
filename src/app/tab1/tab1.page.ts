import { Component } from '@angular/core';
import { ExploreContainerComponent } from '../explore-container/explore-container.component';
import { IonicModule } from '@ionic/angular';
import { MovieService, Movie } from '../services/movie.service';
import { Subject, of,debounceTime, distinctUntilChanged, Observable, switchMap } from 'rxjs';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { add, logOutOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [ExploreContainerComponent, IonicModule, CommonModule],
})
export class Tab1Page {
  private search$ = new Subject<string>();
  movies$: Observable<Movie[]> = of([]);

  constructor(private service: MovieService, private router: Router) {
    addIcons({ logOutOutline, add });
    this.movies$ = this.search$.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(query => query ? this.service.search(query) : of([]))
    );

    this.search$.next('');
  }

  onSearch(event: any){
    const query = event.detail.value;
    this.search$.next(query.trim());
  }

  openDetails(movie: Movie) {
    const movieObj = movie as Movie;
    localStorage.setItem("selectedMovie", JSON.stringify(movieObj));
    this.router.navigate(['/movie', movie.id]);
  }
}
