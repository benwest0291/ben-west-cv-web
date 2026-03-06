import { Component } from '@angular/core';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';
import { HeroComponent } from './features/hero/hero.component';
import { AboutComponent } from './features/about/about.component';
import { FaqComponent } from './features/faq/faq.component';
import { ContactComponent } from './features/contact/contact.component';
import { SkillsComponent } from './features/skills/skills.component';

@Component({
	selector: 'app-root',
	imports: [HeaderComponent, FooterComponent, HeroComponent, AboutComponent, SkillsComponent, FaqComponent, ContactComponent],
	templateUrl: './app.component.html'
})
export class AppComponent {}
