import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExperienceComponent } from '../../components/experience/experience.component';
import { ProjectsComponent } from '../../components/projects/projects.component';

@Component({
  selector: 'app-work-page',
  standalone: true,
  imports: [RouterLink, ProjectsComponent, ExperienceComponent],
  templateUrl: './work-page.component.html',
  styleUrls: ['./work-page.component.scss']
})
export class WorkPageComponent {}
