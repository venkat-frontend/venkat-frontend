import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  activeFilter = 'All';
  filters = ['All', 'Reporting', 'Visualization', 'Platform'];

  allProjects = [
    {
      title: 'Dynamic Report Builder Framework',
      desc: 'Built a configurable reporting platform to support enterprise reporting workflows with reusable UI patterns, data views, and flexible page composition.',
      tags: ['Angular', 'Reporting', 'Reusable UI'],
      category: 'Reporting',
      accent: '#67e8f9',
      year: 'EigenRisk',
      outcome: 'Improved engineering velocity by enabling repeatable reporting feature development across modules.',
      cta: 'See experience',
      link: '#experience'
    },
    {
      title: 'Reusable Dashboard Widget Platform',
      desc: 'Designed configurable dashboard widgets and reusable UI systems for risk analytics workflows, reducing repeated implementation effort.',
      tags: ['Angular', 'Dashboard Systems', 'Modular UI'],
      category: 'Platform',
      accent: '#8b5cf6',
      year: 'EigenRisk',
      outcome: 'Created a scalable dashboard foundation that supported faster product iteration and consistency.',
      cta: 'View architecture focus',
      link: '#skills'
    },
    {
      title: 'EP Curve Visualization Engine',
      desc: 'Developed interactive analytical visualizations using D3.js to help analysts interpret catastrophe risk more effectively.',
      tags: ['D3.js', 'Analytics', 'Charts'],
      category: 'Visualization',
      accent: '#f973b8',
      year: 'EigenRisk',
      outcome: 'Enabled faster risk interpretation through richer analytical charting experiences.',
      cta: 'Explore specialization',
      link: '#about'
    },
    {
      title: 'Exposure Map Overlay & Hazard Layer System',
      desc: 'Built Google Maps-based geospatial overlays and hazard event visualization workflows for exposure footprint analysis.',
      tags: ['Google Maps API', 'Geospatial UI', 'Angular'],
      category: 'Visualization',
      accent: '#67e8f9',
      year: 'EigenRisk',
      outcome: 'Delivered map-driven workflows that made event and exposure analysis more intuitive for users.',
      cta: 'Discuss this work',
      link: '#contact'
    },
    {
      title: 'Excel Multi-sheet Export Framework',
      desc: 'Implemented an ExcelJS-based export engine with rich formatting, hyperlinks, and multi-sheet support for analytics and reporting workflows.',
      tags: ['ExcelJS', 'Exports', 'Reporting'],
      category: 'Reporting',
      accent: '#8b5cf6',
      year: 'EigenRisk',
      outcome: 'Improved reporting flexibility and allowed teams to generate production-grade exports from complex UI flows.',
      cta: 'See reporting work',
      link: '#experience'
    },
    {
      title: 'High-performance Angular Table Framework',
      desc: 'Created reusable Angular table systems supporting 100K+ record workflows, dynamic columns, sorting, pagination, drag-drop reordering, and virtual scrolling.',
      tags: ['Virtual Scrolling', 'PrimeNG', 'Performance'],
      category: 'Platform',
      accent: '#f973b8',
      year: 'EigenRisk',
      outcome: 'Improved large dataset rendering responsiveness by around 40 percent through optimized rendering strategies.',
      cta: 'View technical skills',
      link: '#skills'
    },
  ];

  get filtered() {
    return this.activeFilter === 'All' ? this.allProjects : this.allProjects.filter(p => p.category === this.activeFilter);
  }

  setFilter(f: string) {
    this.activeFilter = f;
  }
}
