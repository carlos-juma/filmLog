import { Injectable, inject } from '@angular/core';
import { Movie } from './movie.service';
import { AuthService } from './auth.service';

export interface WatchedMovie extends Movie {
  watchCount: number;
}

@Injectable({
  providedIn: 'root',
})
export class ListStorageService {
  private authService = inject(AuthService);

  private getUserKey(key: string): string {
    const username = this.authService.getCurrentUsername() || 'guest';
    return `${key}-${username}`;
  }

  private read<T>(key: string, fallback: T): T {
    const raw = localStorage.getItem(this.getUserKey(key));
    return raw ? (JSON.parse(raw) as T) : fallback;
  }

  private write<T>(key: string, value: T): void {
    localStorage.setItem(this.getUserKey(key), JSON.stringify(value));
  }

  getWatchlist(): Movie[] {
    return this.read<Movie[]>('watchlist', []);
  }

  addToWatchlist(movie: Movie): void {
    const list = this.read<Movie[]>('watchlist', []);
    if (!list.some((item) => item.id === movie.id)) {
      list.unshift(movie);
      this.write('watchlist', list);
    }
  }

  removeFromWatchlist(id: string): void {
    const list = this.read<Movie[]>('watchlist', []).filter((item) => item.id !== id);
    this.write('watchlist', list);
  }

  getWatched(): WatchedMovie[] {
    return this.read<WatchedMovie[]>('watched', []);
  }

  addToWatched(movie: Movie): void {
    const list = this.read<WatchedMovie[]>('watched', []);
    const existing = list.find((item) => item.id === movie.id);
    if (existing) {
      existing.watchCount += 1;
    } else {
      list.unshift({ ...movie, watchCount: 1 });
    }
    this.write('watched', list);
  }

  removeFromWatched(id: string): void {
    const list = this.read<WatchedMovie[]>('watched', []).filter((item) => item.id !== id);
    this.write('watched', list);
  }

  resetWatchedCount(id: string): void {
    const list = this.read<WatchedMovie[]>('watched', []).map((item) =>
      item.id === id ? { ...item, watchCount: 0 } : item
    );
    this.write('watched', list);
  }
}
