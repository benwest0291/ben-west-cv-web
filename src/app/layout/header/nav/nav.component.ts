import { Component, inject, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationService } from '../../../core/services/navigation-service';
import { NavItem } from '../../../types/navItem';
import { catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { ButtonComponent } from '../../../components/button/button.component';

@Component({
	selector: 'app-nav',
	imports: [CommonModule, ButtonComponent],
	templateUrl: './nav.component.html',
})
export class NavComponent implements OnInit {
	private navigationService = inject(NavigationService);
	protected logoText: string = 'Ben West';
	navigation: NavItem[] = [];
	isMenuOpen = false;
	isDesktop = window.innerWidth >= 768;

	@HostListener('window:resize')
	onResize() {
		this.isDesktop = window.innerWidth >= 768;

		if (this.isDesktop) {
		this.isMenuOpen = false;
		}
  	}

	ngOnInit(): void {
		this.getNavigation();
		this.isDesktop = window.innerWidth >= 768;
	}

	getNavigation(): void {
		this.navigationService
		.getNavigation()
		.pipe(
			catchError((error) => {
			console.warn('Failed to load navigation JSON:', error);
			this.navigation = [];
			return of([]);
			}),
		)
		.subscribe((data) => {
			this.navigation = data;
		});
	}

	toggleMenu() {
		this.isMenuOpen = !this.isMenuOpen;
	}

	scrollToSection(sectionId: string, event: Event) {
		event.preventDefault();
		this.isMenuOpen = false;

		setTimeout(() => {
		const el = document.getElementById(sectionId);

		if (el) {
			el.scrollIntoView({ behavior: 'smooth' });
		} else {
			console.warn('No element with id', sectionId);
		}
		}, 100);
	}
}
