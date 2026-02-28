import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { About } from '../../types/about';

@Injectable({
  providedIn: 'root',
})
export class AboutService {
    private aboutUrl = 'assets/store/about.json';

    constructor(private http: HttpClient) {}

    getAboutData(): Observable<About> {
        return this.http.get<About>(this.aboutUrl);
    }
}
