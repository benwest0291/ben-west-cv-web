import { Component, inject,	OnInit } from '@angular/core';
import { HeadingComponent } from '../../components/heading/heading.component';
import { ListItemComponent } from '../../components/list-item/list-item.component';
import { FormComponent } from '../../components/form/form.component';
import { ContactService } from '../../core/services/contact-service';
import { InfoService } from '../../core/services/info-service';
import { InfoData } from '../../types/info';
import { ContactData } from '../../types/contact';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
	selector: 'app-contact',
	imports: [HeadingComponent, ListItemComponent, FormComponent],
	templateUrl: './contact.component.html',
})
export class ContactComponent implements OnInit {
	private contactService = inject(ContactService);
	private infoService = inject(InfoService);
	
	protected info: string = '';
	protected recaptureText: string = '';
	protected email: string = '';
	protected linkedIn: string = '';
	protected phoneNumber: string = '';

	ngOnInit(): void {
		this.getContactData();
		this.getInfoData();
	}

	getContactData(): void {
		this.contactService.getContactData().subscribe({
		next: (data: ContactData) => {
			this.info = data.info;
			this.recaptureText = data.recaptureText;
		},
		error: (err) => {
			console.warn('Failed to load contact JSON:', err);
		},
		});
	}

	getInfoData(): void {
		this.infoService.getInfo()
			.pipe(
				catchError((error) => {
					console.warn('Failed to load info JSON:', error);
					this.email = '';
					this.linkedIn = '';
					this.phoneNumber = '';
					return of({} as InfoData);
				})
			)
			.subscribe((data: InfoData) => {
				this.email = data.email || '';
				this.linkedIn = data.linkedIn || '';
				this.phoneNumber = data.phoneNumber || '';
			});
	}
}
