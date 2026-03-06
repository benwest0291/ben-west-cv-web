import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InfoData } from '../../types/info';

@Injectable({
  providedIn: 'root',
})
export class HeroService {
    private http = inject(HttpClient);
    private heroUrl = 'assets/store/hero.json';

    getHeroData(): Observable<InfoData> {
      return this.http.get<InfoData>(this.heroUrl);
    }
}
