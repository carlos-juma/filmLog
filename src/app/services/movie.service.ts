import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";

export interface Movie {
  id: string;
  title: string;
  actors?: string;
  poster_path?: string;
  overview?: string;
}

interface ImdbSearchResponse {
  description: Array<{
    '#IMDB_ID': string;
    '#TITLE': string;
    '#ACTORS': string;
    '#IMG_POSTER': string;
    '#AKA': string;
  }>;
}

@Injectable({
  providedIn: 'root'
})

export class MovieService {
    private imdb_Url = 'https://imdb.iamidiotareyoutoo.com';

    constructor(private http: HttpClient) {}

  search(query: string): Observable<Movie[]> {
  const url = `${this.imdb_Url}/search?q=${encodeURIComponent(query)}`;
  return this.http.get<ImdbSearchResponse>(url).pipe(
    map(response =>
      (response.description ?? []).map(item => ({
        id: item['#IMDB_ID'],
        title: item['#TITLE'],
        actors: item['#ACTORS'],
        poster_path: item['#IMG_POSTER'],
        overview: item['#AKA'],
      }))
    )
  );
}

   getMovieDetails(id: string): Observable<Movie> {
    const url = `${this.imdb_Url}/search?tt=${encodeURIComponent(id)}`;
    return this.http.get<any>(url).pipe(
        map(response => {
        const item = response.description?.[0];
        return {
            id: item['#IMDB_ID'],
            title: item['#TITLE'],
            actors: item['#ACTORS'],
            poster_path: item['#IMG_POSTER'],
            overview: item['#AKA'],
        };
        })
    );
}

}

