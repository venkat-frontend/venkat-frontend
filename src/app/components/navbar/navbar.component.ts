import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  isDark = true;
  scrolled = false;
  menuOpen = false;

  navLinks = [
    { label: 'Home', route: '/' },
    { label: 'About', route: '/about' },
    { label: 'Work', route: '/work' },
    { label: 'Case Studies', route: '/case-studies' },
    { label: 'Writing', route: '/writing' },
    { label: 'Contact', route: '/contact' },
  ];

  constructor(private themeService: ThemeService) {}

  ngOnInit() {
    this.themeService.isDark$.subscribe(v => this.isDark = v);
  }

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled = window.scrollY > 30;
  }

  toggleTheme() {
    this.themeService.toggle();
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }
}
