import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCTS } from '../../site.config';

@Component({
  selector: 'app-products',
  imports: [RouterLink],
  template: `
    <section class="page-hero">
      <div class="container">
        <h1>Our Products</h1>
        <p>Export-grade products with full specifications, HS codes and flexible order quantities.</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="filters">
          @for (c of categories; track c) {
            <button type="button" class="chip" [class.active]="active() === c" (click)="active.set(c)">{{ c }}</button>
          }
        </div>

        <div class="grid-4">
          @for (p of filtered(); track p.name) {
            <div class="card product">
              <div class="product-emoji">{{ p.emoji }}</div>
              <span class="tag">{{ p.category }}</span>
              <h3>{{ p.name }}</h3>
              <p>{{ p.description }}</p>
              <dl class="specs">
                <dt>MOQ</dt><dd>{{ p.moq }}</dd>
                <dt>HS Code</dt><dd>{{ p.hsCode }}</dd>
              </dl>
              <a routerLink="/enquiry" [queryParams]="{ product: p.name }" class="btn btn-primary btn-block">Enquire Now</a>
            </div>
          } @empty {
            <p>No products in this category yet.</p>
          }
        </div>
      </div>
    </section>
  `,
})
export class Products {
  protected readonly categories = ['All', ...new Set(PRODUCTS.map((p) => p.category))];
  protected readonly active = signal('All');
  protected readonly filtered = computed(() =>
    this.active() === 'All' ? PRODUCTS : PRODUCTS.filter((p) => p.category === this.active()),
  );
}
