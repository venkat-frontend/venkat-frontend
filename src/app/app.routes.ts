import { Routes } from '@angular/router';
import { AboutPageComponent } from './pages/about-page/about-page.component';
import { CaseStudiesPageComponent } from './pages/case-studies-page/case-studies-page.component';
import { ContactPageComponent } from './pages/contact-page/contact-page.component';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { WorkPageComponent } from './pages/work-page/work-page.component';
import { WritingPageComponent } from './pages/writing-page/writing-page.component';

export const appRoutes: Routes = [
  { path: '', component: HomePageComponent, title: 'Venkat | Angular Frontend Engineer' },
  { path: 'about', component: AboutPageComponent, title: 'About | Venkat' },
  { path: 'work', component: WorkPageComponent, title: 'Work | Venkat' },
  { path: 'case-studies', component: CaseStudiesPageComponent, title: 'Case Studies | Venkat' },
  { path: 'writing', component: WritingPageComponent, title: 'Writing | Venkat' },
  { path: 'contact', component: ContactPageComponent, title: 'Contact | Venkat' },
  { path: '**', redirectTo: '' }
];
