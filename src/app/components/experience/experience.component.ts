import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss']
})
export class ExperienceComponent {
  jobs = [
    {
      company: 'TechCorp Solutions',
      role: 'Senior Frontend Developer',
      period: 'Jan 2023 – Present',
      type: 'Full-time',
      bullets: [
        'Led migration of legacy AngularJS app to Angular 16, reducing load time by 60%',
        'Built reusable design system with 40+ components used across 5 product teams',
        'Mentored 3 junior developers and conducted weekly code reviews',
        'Improved Lighthouse performance score from 58 → 94 across all modules'
      ]
    },
    {
      company: 'Pixel Studio',
      role: 'Frontend Developer',
      period: 'Jun 2021 – Dec 2022',
      type: 'Full-time',
      bullets: [
        'Developed 12+ client websites using React and Next.js with CMS integration',
        'Implemented CI/CD pipeline using GitHub Actions reducing deployment time by 40%',
        'Collaborated closely with designers converting Figma specs to pixel-perfect UI',
        'Integrated REST and GraphQL APIs for dynamic content rendering'
      ]
    },
    {
      company: 'StartupXYZ',
      role: 'Junior Frontend Developer',
      period: 'Aug 2020 – May 2021',
      type: 'Full-time',
      bullets: [
        'Built responsive landing pages and product dashboards from scratch',
        'Worked in Agile sprints and contributed to sprint planning and retrospectives',
        'Introduced SCSS architecture (BEM) improving CSS maintainability significantly',
      ]
    },
    {
      company: 'Freelance',
      role: 'Web Developer',
      period: '2019 – 2020',
      type: 'Contract',
      bullets: [
        'Designed and developed 8 websites for local businesses and startups',
        'Handled client communication, scoping, and delivery end-to-end',
        'Provided ongoing maintenance, SEO optimisation, and performance tuning'
      ]
    }
  ];
}
