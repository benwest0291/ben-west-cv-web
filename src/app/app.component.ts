import { Component, HostListener, signal } from '@angular/core';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';
import { HeroComponent } from './features/hero/hero.component';
import { AboutComponent } from './features/about/about.component';
import { FaqComponent } from './features/faq/faq.component';
import { ContactComponent } from './features/contact/contact.component';
import { SkillsComponent } from './features/skills/skills.component';
import { ComingSoonComponent } from './features/coming-soon/coming-soon.component';

@Component({
	selector: 'app-root',
	imports: [HeaderComponent, FooterComponent, HeroComponent, AboutComponent, SkillsComponent, FaqComponent, ContactComponent, ComingSoonComponent],
	templateUrl: './app.component.html'
})
export class AppComponent {
	// Set to false to bring back the full site
	protected readonly comingSoon: boolean = true;

	showScrollTop = signal(false);

	@HostListener('window:scroll')
	onScroll(): void {
		this.showScrollTop.set(window.scrollY > 350);
	}

	scrollToTop(): void {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}
}
