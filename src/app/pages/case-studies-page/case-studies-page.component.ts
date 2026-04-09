import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-case-studies-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './case-studies-page.component.html',
  styleUrls: ['./case-studies-page.component.scss']
})
export class CaseStudiesPageComponent {
  caseStudies = [
    {
      accent: '#67e8f9',
      category: 'Reporting Platform',
      title: 'Dynamic Report Builder Framework',
      summary: 'A configurable reporting system for enterprise users who needed flexible report composition, reusable layouts, and export-friendly output flows.',
      challenge: 'Reporting features were becoming repetitive across modules, and teams needed a more reusable approach for assembling report pages, data blocks, and delivery flows.',
      approach: [
        'Designed reusable Angular UI patterns for report composition, data presentation, and page-level interactions.',
        'Built configurable structures so teams could assemble reporting workflows without rebuilding the same frontend logic repeatedly.',
        'Aligned the UI with export and downstream reporting needs to keep the platform useful beyond the screen itself.'
      ],
      impact: [
        'Reduced repeated feature development effort across reporting modules.',
        'Improved delivery speed by creating a more scalable frontend foundation for reporting workflows.',
        'Supported production-ready reporting experiences that fit enterprise analytics usage.'
      ],
      stack: ['Angular', 'TypeScript', 'RxJS', 'Reusable UI', 'Reporting']
    },
    {
      accent: '#8b5cf6',
      category: 'Analytics Dashboard',
      title: 'Reusable Dashboard Widget Platform',
      summary: 'A reusable widget system for risk analytics dashboards that supported modular delivery, consistency, and faster iteration across product areas.',
      challenge: 'Dashboard development was at risk of becoming fragmented, with repeated UI effort and inconsistent interaction patterns across modules.',
      approach: [
        'Created configurable dashboard widgets and shared interaction patterns for enterprise analytics workflows.',
        'Focused on modular Angular architecture so new widgets could be introduced with less repeated setup.',
        'Balanced usability, layout consistency, and team-friendly implementation for long-term maintainability.'
      ],
      impact: [
        'Reduced repeated frontend implementation effort across dashboard features.',
        'Improved consistency across product modules and made dashboard delivery faster.',
        'Created a reusable dashboard foundation that supported future product growth.'
      ],
      stack: ['Angular', 'Dashboard Systems', 'Modular UI', 'Performance']
    },
    {
      accent: '#f973b8',
      category: 'Visualization',
      title: 'D3.js Charting and Geospatial Analytics Workflows',
      summary: 'Analytical visualization work spanning pie, donut, filled donut, horizontal bar, vertical bar, EP curve charts, and Google Maps-based exposure overlays.',
      challenge: 'Analysts needed richer, more interpretable visualization tools for catastrophe risk interpretation, event analysis, and exposure footprint workflows.',
      approach: [
        'Built multiple chart types in D3.js to support analytics-heavy interpretation and reporting experiences.',
        'Developed map-based overlays and hazard layer workflows using Google Maps for geospatial exploration.',
        'Focused on analytical clarity, interaction quality, and integration into broader product workflows instead of isolated visual components.'
      ],
      impact: [
        'Improved visual interpretation for risk analysts working with catastrophe and exposure data.',
        'Brought richer analytical depth to product workflows through charts and maps built into enterprise UI systems.',
        'Expanded the product ability to communicate data through both tabular and visual experiences.'
      ],
      stack: ['D3.js', 'Google Maps API', 'Analytics UI', 'Angular']
    },
    {
      accent: '#67e8f9',
      category: 'Performance Engineering',
      title: 'High-performance Angular Table Framework',
      summary: 'Reusable data-heavy Angular tables designed for 100K+ record workflows, dynamic columns, sorting, pagination, drag-drop, and virtual scrolling.',
      challenge: 'Large enterprise datasets created rendering pressure and interaction complexity, especially for users navigating dense analytical tables.',
      approach: [
        'Built reusable table frameworks with support for dynamic columns, sorting, pagination, drag-drop reordering, and virtual scrolling.',
        'Used OnPush change detection, optimized DOM updates, and lazy rendering strategies to improve responsiveness.',
        'Shaped the table system as reusable product infrastructure rather than a one-off implementation.'
      ],
      impact: [
        'Improved large dataset rendering responsiveness by around 40 percent.',
        'Enabled 100K+ record workflows in a more usable and scalable Angular UI.',
        'Created reusable data-table infrastructure that supported multiple enterprise modules.'
      ],
      stack: ['Angular', 'PrimeNG', 'Virtual Scrolling', 'OnPush', 'Performance']
    }
  ];
}
