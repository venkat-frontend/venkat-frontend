import { Component } from '@angular/core';
import { AboutComponent } from '../../components/about/about.component';
import { ExperienceComponent } from '../../components/experience/experience.component';
import { SkillsComponent } from '../../components/skills/skills.component';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [AboutComponent, SkillsComponent, ExperienceComponent],
  templateUrl: './about-page.component.html',
  styleUrls: ['./about-page.component.scss']
})
export class AboutPageComponent {}
