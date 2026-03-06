import { Component, inject, OnInit } from '@angular/core';
import { HeadingComponent } from '../../components/heading/heading.component';
import { FaqService } from '../../core/services/faq-service';
import { FAQ } from '../../types/faq';
import { BarComponent } from '../../components/bar/bar.component';

@Component({
  selector: 'app-faq',
  imports: [HeadingComponent, BarComponent],
  templateUrl: './faq.component.html',
})
export class FaqComponent implements OnInit {
	private faqService = inject(FaqService);
	protected heading = '';
 	protected faqs: FAQ[] = [];

	ngOnInit(): void {
		this.getFaq();
	}

	getFaq(){
		this.faqService.getFaqs().subscribe({
		next: (data: FAQ[]) => {
			this.faqs = data;
			this.heading = this.faqService.heading
			console.log(this.faqs);
		},
		error: (err) => {
			console.warn('Failed to load contact JSON:', err);
		},
		});
	}	
}
