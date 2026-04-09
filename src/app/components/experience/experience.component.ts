import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss']
})
export class ExperienceComponent {
  jobs = [
    {
      company: 'EigenRisk | Bangalore / Remote',
      role: 'Senior Software Engineer - Frontend',
      period: 'Jan 2022 - Present',
      type: 'Full-time',
      bullets: [
        'Built high-performance reusable Angular table frameworks supporting 100K+ record workflows, dynamic columns, sorting, pagination, drag-drop reordering, and virtual scrolling.',
        'Improved large dataset rendering responsiveness by around 40 percent through OnPush change detection, optimized DOM updates, and lazy rendering strategies.',
        'Designed configurable dashboard widgets and reusable UI systems that reduced repeated feature development effort across modules.',
        'Built interactive EP curve charts and analytical visualizations using D3.js for catastrophe risk interpretation.',
        'Developed Google Maps-based geospatial overlays and hazard event visualization workflows for exposure footprint analysis.',
        'Led Angular refactoring and modularization initiatives, converting legacy components into scalable and maintainable architecture.',
        'Delivered an Excel export engine using ExcelJS with rich formatting, hyperlinks, and multi-sheet reporting support.',
        'Solved multiple client-blocking issues during Angular migration and contributed to AWS Lambda and Node.js backend fixes for analytics modules.'
      ]
    }
  ];
}
