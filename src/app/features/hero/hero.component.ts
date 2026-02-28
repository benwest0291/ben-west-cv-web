import { Component, inject, OnInit } from '@angular/core';
import { HeroService } from '../../core/services/hero-service';
import { ButtonComponent } from '../../components/button/button.component';

@Component({
	selector: 'app-hero',
	imports: [ButtonComponent],
	templateUrl: './hero.component.html',
})
export class HeroComponent implements OnInit {
	private heroService = inject(HeroService);
	protected mainTitle: string = '';
	protected titleHighlight: string = '';
	protected description: string = '';
	
    ngOnInit(): void {
      this.getHeroData();
    }

	getHeroData(): void {
		this.heroService.getHeroData()
			.subscribe({
				next: (data) => {
					this.mainTitle = data.mainTitle;
					this.titleHighlight = data.titleHighlight;
					this.description = data.description;
				},
				error: (err) => {
					console.warn('Failed to load hero JSON:', err);
				}
			});
	}
}
