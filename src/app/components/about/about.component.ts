import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  tags = [
    'Angular 12+',
    'TypeScript',
    'RxJS',
    'D3.js',
    'Google Maps API',
    'PrimeNG',
    'ExcelJS',
    'Virtual Scrolling',
    'OnPush',
    'REST APIs',
    'Node.js',
    'AWS Lambda'
  ];

  highlights = [
    {
      value: 'EigenRisk',
      label: 'Building risk analytics and catastrophe modeling workflows used for exposure analysis, portfolio risk assessment, and reporting.'
    },
    {
      value: 'Performance',
      label: 'Focused on large dataset rendering, virtual scrolling, optimized change detection, and scalable dashboard systems.'
    },
    {
      value: 'UI Systems',
      label: 'Built reusable table frameworks, dashboard widgets, reporting platforms, map overlays, and analytical visualizations.'
    }
  ];
}
