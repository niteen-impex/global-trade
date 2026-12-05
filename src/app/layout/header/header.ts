import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SITE } from '../../site.config';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <div class="topbar">
      <div class="container topbar-inner">
        <span>📞 {{ site.phone }}</span>
        <span>✉️ {{ site.email }}</span>
        <span class="hide-sm">🕘 {{ site.hours }}</span>
      </div>
    </div>
    <header class="navbar">
      <div class="container nav-inner">
        <a routerLink="/" class="brand" (click)="open.set(false)">
          <img src="favicon.svg" alt="" width="36" height="36" />
          <span>{{ site.company }}</span>
        </a>

        <button
          class="menu-btn"
          type="button"
          [attr.aria-expanded]="open()"
          aria-label="Toggle menu"
          (click)="open.set(!open())"
        >
          {{ open() ? '✕' : '☰' }}
        </button>

        <nav [class.show]="open()">
          @for (link of links; track link.path) {
            <a
              [routerLink]="link.path"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: link.path === '/' }"
              (click)="open.set(false)"
              >{{ link.label }}</a
            >
          }
          <a routerLink="/enquiry" class="btn btn-accent nav-cta" (click)="open.set(false)">Get a Quote</a>
        </nav>
      </div>
    </header>
  `,
})
export class Header {
  protected readonly site = SITE;
  protected readonly open = signal(false);
  protected readonly links = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/products', label: 'Products' },
    { path: '/enquiry', label: 'Enquiry' },
    { path: '/connect', label: 'Connect' },
  ];
}
