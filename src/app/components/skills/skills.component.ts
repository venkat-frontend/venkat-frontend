import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  categories = [
    {
      title: 'Frontend Core',
      icon: 'NG',
      skills: [
        { name: 'Angular 12+', level: 96 },
        { name: 'TypeScript', level: 94 },
        { name: 'JavaScript (ES6+)', level: 92 },
        { name: 'RxJS', level: 91 },
        { name: 'HTML5 / CSS3 / SCSS', level: 95 },
      ]
    },
    {
      title: 'UI Engineering',
      icon: 'UI',
      skills: [
        { name: 'PrimeNG / Angular Material / Bootstrap', level: 90 },
        { name: 'D3.js visualizations', level: 88 },
        { name: 'Google Maps API overlays', level: 86 },
        { name: 'Virtual scrolling and dynamic tables', level: 93 },
        { name: 'ExcelJS / drag-drop UI systems', level: 89 },
      ]
    },
    {
      title: 'Architecture & Delivery',
      icon: 'SYS',
      skills: [
        { name: 'Reusable component design', level: 94 },
        { name: 'OnPush and performance optimization', level: 92 },
        { name: 'Lazy loading and modular architecture', level: 89 },
        { name: 'REST APIs / async data flows', level: 87 },
        { name: 'Node.js and AWS Lambda exposure', level: 76 },
        { name: 'Agile, debugging, production support', level: 91 },
      ]
    }
  ];
}
