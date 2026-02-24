import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-reactive-demo',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reactive-demo.html',
  styleUrls: ['./reactive-demo.css'] // fixed
})
export class ReactiveDemo {
  roles = ['Admin', 'User', 'Guest'];

  form: FormGroup;
  submitted = false;
  lastSubmitted: any = null;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      username: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(12),
          Validators.pattern(/^[a-zA-Z0-9_]+$/)
        ]
      ],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      role: ['', Validators.required],
      gender: ['', Validators.required],
      status: ['', Validators.required],
      comments: ['']
    });
  }

  isInvalid(name: string): boolean {
    const control = this.form.get(name);
    return !!(control && control.touched && control.invalid);
  }

  getError(name: string): string {
    const control = this.form.get(name);
    if (!control || !control.errors) return '';

    if (control.errors['required']) return 'This field is required.';
    if (control.errors['email']) return 'Please enter a valid email.';
    if (control.errors['minlength']) return `Minimum of ${control.errors['minlength'].requiredLength} characters.`;
    if (control.errors['maxlength']) return `Maximum of ${control.errors['maxlength'].requiredLength} characters.`;
    if (control.errors['pattern']) {
      if (name === 'username') return 'Only letters, numbers, and underscore (_) allowed.';
      return 'Invalid format.';
    }

    return 'Invalid input.';
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.lastSubmitted = this.form.value;
    this.submitted = true;

    this.form.reset();

    setTimeout(() => (this.submitted = false), 3000);
  }
}
