import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  tags = ['Angular', 'React', 'TypeScript', 'SCSS', 'RxJS', 'Node.js', 'Git', 'Figma', 'Jest', 'REST APIs'];
}
