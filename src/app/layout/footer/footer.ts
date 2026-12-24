// footer.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface FooterLink {
  label: string;
  path: string;
  fragment?: string;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
})
export class FooterComponent {
  readonly currentYear = new Date().getFullYear();

  readonly navLinks: FooterLink[] = [
    { label: 'Inicio', path: '/' },
    { label: 'Servicios', path: '/', fragment: 'servicios' },
    { label: 'Portafolio', path: '/portfolio' },
    { label: 'Acerca de', path: '/about' },
    { label: 'Blog', path: '/blog' },
    { label: 'Currículum', path: '/resume' },
  ];
}