import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  categories = [
    {
      title: 'Frontend',
      icon: '◈',
      skills: [
        { name: 'Angular', level: 92 },
        { name: 'React', level: 85 },
        { name: 'TypeScript', level: 90 },
        { name: 'SCSS / CSS', level: 95 },
        { name: 'RxJS', level: 80 },
      ]
    },
    {
      title: 'Tools & Workflow',
      icon: '⬡',
      skills: [
        { name: 'Git / GitHub', level: 88 },
        { name: 'Webpack / Vite', level: 78 },
        { name: 'Jest / Testing', level: 75 },
        { name: 'Figma', level: 80 },
        { name: 'Docker basics', level: 60 },
      ]
    },
    {
      title: 'Backend / Other',
      icon: '◇',
      skills: [
        { name: 'Node.js', level: 70 },
        { name: 'REST APIs', level: 85 },
        { name: 'GraphQL', level: 65 },
        { name: 'Firebase', level: 72 },
        { name: 'PostgreSQL', level: 60 },
      ]
    }
  ];
}
