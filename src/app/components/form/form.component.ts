import { Component, inject, Input } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormService } from '../../core/services/form-service';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.component.html',
})
export class FormComponent {
    @Input() recaptureText: string = '';

    private fb = inject(FormBuilder);
    private formService = inject(FormService);

    submitting = false;
    submitted = false;
    errorMessage = '';

    contactForm: FormGroup = this.fb.group({
        name: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        subject: ['', Validators.required],
        message: ['', Validators.required],
    });

    onSubmit(): void {
        if (this.contactForm.invalid) {
            this.contactForm.markAllAsTouched();
            return;
        }

        this.submitting = true;
        this.errorMessage = '';

        this.formService.submitForm(this.contactForm.value).subscribe({
        next: () => {
            this.submitting = false;
            this.submitted = true;
            this.contactForm.reset();
        },
        error: () => {
            this.submitting = false;
            this.errorMessage = 'Something went wrong. Please try again.';
        },
        });
    }
}
