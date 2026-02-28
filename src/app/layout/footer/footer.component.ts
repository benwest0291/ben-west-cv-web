import { Component, inject, OnInit } from '@angular/core';
import { InfoService } from '../../core/services/info-service';
import { InfoData } from '../../types/info';
import { ListItemComponent } from '../../components/list-item/list-item.component';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
	selector: 'app-footer',
	imports: [ListItemComponent],
	templateUrl: './footer.component.html'
})
export class FooterComponent implements OnInit {
	private infoService = inject(InfoService);

	protected logoText: string = 'Ben West';
	protected baseText: string = '';
	protected email: string = '';
	protected linkedIn: string = '';
	protected phoneNumber: string = '';

	ngOnInit(): void {
		this.getInfoData();
	}

	getInfoData(): void {
		this.infoService.getInfo()
			.pipe(
				catchError((error) => {
					console.warn('Failed to load info JSON:', error);
					this.baseText = '';
					this.email = '';
					this.linkedIn = '';
					this.phoneNumber = '';
					return of({} as InfoData);
				})
			)
			.subscribe((data: InfoData) => {
				this.baseText = data.baseText || '';
				this.email = data.email || '';
				this.linkedIn = data.linkedIn || '';
				this.phoneNumber = data.phoneNumber || '';
			});
	}
}
