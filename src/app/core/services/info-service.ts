import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { InfoData } from '../../types/info';

@Injectable({
	providedIn: 'root',
})
export class InfoService {
	private infoUrl = 'assets/store/info.json';

	constructor(private http: HttpClient) {}

	getInfo(): Observable<InfoData> {
		return this.http.get<InfoData>(this.infoUrl);
	}
}
