import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CONTACT_INQUIRY_TOPICS } from '../../data/data';
import { ContactSubmissionService } from '../../services/contact-submission.service';

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule],
  templateUrl: './contact-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactFormComponent {
  private readonly fb = inject(FormBuilder);
  readonly submission = inject(ContactSubmissionService);

  readonly topics = CONTACT_INQUIRY_TOPICS;

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: [this.topics[0], [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(15)]],
    botcheck: [false],
  });

  isInvalid(controlName: 'name' | 'email' | 'subject' | 'message'): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }

  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const result = await this.submission.submit(this.form.getRawValue());
    if (result.ok) {
      this.form.reset({
        name: '',
        email: '',
        subject: this.topics[0],
        message: '',
        botcheck: false,
      });
    }
  }
}