import { Component } from '@angular/core';
import { BlogComponent } from '../../components/blog/blog.component';

@Component({
  selector: 'app-writing-page',
  standalone: true,
  imports: [BlogComponent],
  templateUrl: './writing-page.component.html',
  styleUrls: ['./writing-page.component.scss']
})
export class WritingPageComponent {}
