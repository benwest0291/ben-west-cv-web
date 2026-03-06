import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NavItem } from '../../types/navItem';


@Injectable({ 
	providedIn: 'root' 
})
export class NavigationService {
	private http = inject(HttpClient);
	private navUrl = '/assets/store/navigation.json';

	getNavigation(): Observable<NavItem[]> {
		return this.http.get<NavItem[]>(this.navUrl);
	}
}
