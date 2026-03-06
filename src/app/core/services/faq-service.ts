import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';
import { FAQ, FaqData } from '../../types/faq';

@Injectable({
  providedIn: 'root',
})
export class FaqService {
    private http = inject(HttpClient);
    private faqUrl = 'assets/store/faq.json';
    heading = '';

    getFaqs(): Observable<FAQ[]> {
        return this.http.get<FaqData>(this.faqUrl).pipe(
            tap((data) => this.heading = data.heading),
            map((data) => data.items)
        );
    }
}
