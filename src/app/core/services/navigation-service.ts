import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NavItem } from '../../types/navItem';


@Injectable({ providedIn: 'root' })
export class NavigationService {
    private navUrl = '/assets/store/navigation.json';
    private http = inject(HttpClient);

    getNavigation(): Observable<NavItem[]> {
      return this.http.get<NavItem[]>(this.navUrl);
    }
}
