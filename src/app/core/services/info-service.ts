import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InfoData } from '../../types/info';

@Injectable({
  providedIn: 'root',
})
export class InfoService {
    private http = inject(HttpClient);
    private infoUrl = 'assets/store/info.json';

    getInfo(): Observable<InfoData> {
      return this.http.get<InfoData>(this.infoUrl);
    }
}
