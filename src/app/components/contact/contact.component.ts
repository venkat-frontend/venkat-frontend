import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  submitted = false;
  sending = false;

  model = { name: '', email: '', subject: '', message: '' };

  socials = [
    { label: 'GitHub', handle: '@venkat', href: '#', icon: 'GH' },
    { label: 'LinkedIn', handle: 'Venkat K', href: '#', icon: 'IN' },
    { label: 'Twitter / X', handle: '@venkatdev', href: '#', icon: 'X' },
    { label: 'Email', handle: 'venkat@email.com', href: 'mailto:venkat@email.com', icon: '✉' },
  ];

  onSubmit(form: NgForm) {
    if (form.invalid) return;
    this.sending = true;
    // Simulate async send
    setTimeout(() => {
      this.sending = false;
      this.submitted = true;
      form.resetForm();
    }, 1500);
  }
}
