import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  submitted = false;
  sending = false;

  model = { name: '', email: '', subject: '', message: '' };

  socials = [
    { label: 'Phone', handle: '+91 8500155244', href: 'tel:+918500155244', icon: 'PH' },
    { label: 'Email', handle: 'yamalavenkateswarlu1999@gmail.com', href: 'mailto:yamalavenkateswarlu1999@gmail.com', icon: 'EM' },
    { label: 'Location', handle: 'Hyderabad / Bangalore, India', href: '#contact', icon: 'IN' },
    { label: 'Preferred roles', handle: 'Senior Frontend Engineer / Angular Lead / UI Platform Engineer', href: '#home', icon: 'JR' },
  ];

  onSubmit(form: NgForm) {
    if (form.invalid) return;
    this.sending = true;

    setTimeout(() => {
      this.sending = false;
      this.submitted = true;
      form.resetForm();
    }, 1500);
  }
}
