import { Component } from '@angular/core';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss']
})
export class BlogComponent {
  posts = [
    {
      title: 'Angular Signals: A Deep Dive into Reactive State',
      excerpt: 'Explore how Angular Signals redefine reactivity, offer finer-grained change detection, and simplify state management compared to RxJS.',
      date: 'Dec 12, 2024',
      readTime: '8 min read',
      tag: 'Angular',
      accent: '#00d4ff'
    },
    {
      title: 'Building a Design System That Actually Scales',
      excerpt: 'Lessons learned from building and maintaining a component library used by 5 teams — token architecture, versioning, and documentation.',
      date: 'Nov 3, 2024',
      readTime: '11 min read',
      tag: 'Design Systems',
      accent: '#7c3aed'
    },
    {
      title: 'CSS Container Queries: The Layout Revolution',
      excerpt: 'Container queries are finally here. How they differ from media queries, when to use them, and real-world patterns for component-driven design.',
      date: 'Oct 18, 2024',
      readTime: '6 min read',
      tag: 'CSS',
      accent: '#00d4ff'
    },
    {
      title: 'TypeScript Utility Types You\'re Probably Not Using',
      excerpt: 'From Partial to Infer — a practical guide to TypeScript\'s lesser-known utility types that will clean up your code dramatically.',
      date: 'Sep 5, 2024',
      readTime: '9 min read',
      tag: 'TypeScript',
      accent: '#7c3aed'
    },
    {
      title: 'Web Performance: The Metrics That Actually Matter',
      excerpt: 'INP, CLS, LCP — decode Core Web Vitals and learn what actually impacts real user experience and search rankings in 2024.',
      date: 'Aug 22, 2024',
      readTime: '7 min read',
      tag: 'Performance',
      accent: '#00d4ff'
    },
    {
      title: 'RxJS Patterns for Complex Angular Applications',
      excerpt: 'Practical RxJS operator combinations, error handling strategies, and state management patterns for enterprise Angular apps.',
      date: 'Jul 14, 2024',
      readTime: '12 min read',
      tag: 'RxJS',
      accent: '#7c3aed'
    }
  ];
}
