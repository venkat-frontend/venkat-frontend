import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AboutComponent } from '../../components/about/about.component';
import { BlogComponent } from '../../components/blog/blog.component';
import { ContactComponent } from '../../components/contact/contact.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { ProjectsComponent } from '../../components/projects/projects.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink, HeroComponent, AboutComponent, ProjectsComponent, BlogComponent, ContactComponent],
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss']
})
export class HomePageComponent {}
