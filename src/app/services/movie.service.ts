import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { map } from "rxjs/operators";

export interface Movie{
    id: number;
    title: string;
    overview? : string;
    release_date? : string;
    poster_path? : string;
}

@Injectable({
  providedIn: 'root'
})

export class MovieService {
    private imdb_Url = 'https://imdb.iamidiotareyoutoo.com';

    constructor(private http: HttpClient) {}

    search(query: String):Observable<Movie[]> {
        const url = `${this.imdb_Url}/search/${query}`;
        return this.http.get<{results: Movie[]}>(url).pipe(
            map(response => response.results || [])
        );
    }

    getMovieDetails(id: number): Observable<Movie> {
        const url = `${this.imdb_Url}/movie/${id}`;
        return this.http.get<Movie>(url);
    }

}

