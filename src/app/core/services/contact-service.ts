import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ContactData } from '../../types/contact';
@Injectable({
  providedIn: 'root',
})
export class ContactService {
    private http = inject(HttpClient);
    private contactUrl = 'assets/store/contact.json';

    getContactData(): Observable<ContactData> {
      return this.http.get<ContactData>(this.contactUrl);
    }
}