import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Character {
  id: number;
  name: string;
  ki: string;
  race: string;
  image: string;
  transformations: Transformation[];
}
export interface ApiResponse {
  items: Character[];
}

export interface Transformation {
  id: number;
  name: string;
  image: string;
  ki: string;
}

@Injectable({
  providedIn: 'root'
})
export class Dragonball {

  private http = inject(HttpClient);
  private apiUrl = 'https://dragonball-api.com/api';

  constructor() { }

  getCharacters(): Observable<Character[]> {
    console.log('Fetching characters from API:', `${this.apiUrl}/characters`);
    return this.http.get<ApiResponse>(`${this.apiUrl}/characters`).pipe(
      map(response => response.items)
    );
  }

  getCharacterDetails(id: number): Observable<Character> {
    // Este endpoint sí devuelve el objeto Character completo
    return this.http.get<Character>(`${this.apiUrl}/characters/${id}`);
  }

  getTransformationDetails(id: number): Observable<Transformation> {
    return this.http.get<Transformation>(`${this.apiUrl}/transformations/${id}`);
  }
}
