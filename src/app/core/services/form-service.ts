import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { FormData } from '../../types/form-data';

@Injectable({
  providedIn: 'root',
})
export class FormService {
	private http = inject(HttpClient);
	private readonly formspreeUrl = 'https://formspree.io/f/xpqyaykz';

	submitForm(data: FormData): Observable<object> {
		return this.http.post(this.formspreeUrl, data, {
		headers: { Accept: 'application/json' },
		});
	}
}
