import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  activeFilter = 'All';
  filters = ['All', 'Angular', 'React', 'Full Stack'];

  allProjects = [
    {
      title: 'DesignSystem Pro',
      desc: 'A comprehensive Angular component library with 50+ components, theming support, and accessibility built-in.',
      tags: ['Angular', 'SCSS', 'Storybook'],
      category: 'Angular',
      accent: '#00d4ff',
      year: '2024',
      link: '#', github: '#'
    },
    {
      title: 'Dashboard Analytics',
      desc: 'Real-time analytics dashboard with interactive charts, dark/light mode, and websocket data streams.',
      tags: ['React', 'D3.js', 'WebSocket'],
      category: 'React',
      accent: '#7c3aed',
      year: '2024',
      link: '#', github: '#'
    },
    {
      title: 'E-Commerce Platform',
      desc: 'Full-stack e-commerce app with Angular frontend, Node.js backend, Stripe payments, and CMS.',
      tags: ['Angular', 'Node.js', 'Stripe'],
      category: 'Full Stack',
      accent: '#00d4ff',
      year: '2023',
      link: '#', github: '#'
    },
    {
      title: 'Portfolio Builder',
      desc: 'Drag-and-drop portfolio builder SPA with live preview, export to HTML, and custom domain support.',
      tags: ['React', 'TypeScript', 'Firebase'],
      category: 'React',
      accent: '#7c3aed',
      year: '2023',
      link: '#', github: '#'
    },
    {
      title: 'Task Flow App',
      desc: 'Kanban-style task manager with drag-and-drop, team collaboration, real-time updates via RxJS.',
      tags: ['Angular', 'RxJS', 'Firebase'],
      category: 'Angular',
      accent: '#00d4ff',
      year: '2023',
      link: '#', github: '#'
    },
    {
      title: 'DevBlog Platform',
      desc: 'Markdown-powered blogging platform with syntax highlighting, SEO optimization, and RSS feeds.',
      tags: ['Next.js', 'MDX', 'Vercel'],
      category: 'Full Stack',
      accent: '#7c3aed',
      year: '2022',
      link: '#', github: '#'
    },
  ];

  get filtered() {
    return this.activeFilter === 'All' ? this.allProjects : this.allProjects.filter(p => p.category === this.activeFilter);
  }

  setFilter(f: string) { this.activeFilter = f; }
}
