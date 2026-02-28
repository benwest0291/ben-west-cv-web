import { Component, inject, OnInit } from '@angular/core';
import { HeadingComponent } from "../../components/heading/heading.component";
import { ButtonComponent } from "../../components/button/button.component";
import { AboutService } from '../../core/services/about-service';

@Component({
	selector: 'app-about',
	imports: [HeadingComponent, ButtonComponent],
	templateUrl: './about.component.html',
})
export class AboutComponent implements OnInit {
	private aboutService = inject(AboutService);
	protected heading: string = '';
	protected description: string = ''

	ngOnInit(): void {
		this.getAboutData();
	}

	getAboutData(): void {
		this.aboutService.getAboutData()
			.subscribe({
				next: (data) => {
					this.heading = data.heading;
					this.description = data.description;
				},
				error: (err) => {
					console.warn('Failed to load about JSON:', err);
				}
			});
	}
}
