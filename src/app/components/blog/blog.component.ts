import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss']
})
export class BlogComponent {
  valuePoints = [
    'Enterprise Angular delivery for analytics and reporting products',
    'Performance-focused UI systems for large datasets and virtual scrolling',
    'Reusable dashboard, table, chart, and export frameworks',
    'Cross-team execution with product, backend, QA, and production support'
  ];

  posts = [
    {
      title: 'Large-scale data rendering in Angular',
      excerpt: 'Building Angular tables for 100K+ record workflows requires careful rendering strategy, virtual scrolling, and smarter DOM updates.',
      date: 'Core strength',
      readTime: 'Performance',
      tag: 'Angular',
      accent: '#67e8f9'
    },
    {
      title: 'Analytical dashboards and reusable widget systems',
      excerpt: 'Reusable dashboard architecture reduces duplication and gives product teams a faster path to consistent enterprise UI delivery.',
      date: 'Core strength',
      readTime: 'Architecture',
      tag: 'Dashboard',
      accent: '#8b5cf6'
    },
    {
      title: 'D3.js charts and Google Maps for enterprise analytics',
      excerpt: 'Built charting experiences including pie, donut, filled donut, horizontal bar, vertical bar, and EP curve visualizations alongside geospatial product workflows.',
      date: 'Core strength',
      readTime: 'Visualization',
      tag: 'D3.js',
      accent: '#f973b8'
    },
    {
      title: 'AI-assisted productivity for frontend engineering',
      excerpt: 'I use GitHub Copilot, ChatGPT, and Claude to accelerate debugging, refactoring, documentation, and component scaffolding.',
      date: 'Core strength',
      readTime: 'AI Workflow',
      tag: 'Productivity',
      accent: '#67e8f9'
    }
  ];
}
