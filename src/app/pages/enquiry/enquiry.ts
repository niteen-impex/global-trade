import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { PRODUCTS, SITE } from '../../site.config';

type Status = 'idle' | 'sending' | 'success' | 'error';

@Component({
  selector: 'app-enquiry',
  imports: [ReactiveFormsModule],
  templateUrl: './enquiry.html',
})
export class Enquiry {
  private readonly fb = inject(FormBuilder);
  private readonly http = inject(HttpClient);
  private readonly route = inject(ActivatedRoute);

  protected readonly site = SITE;
  protected readonly products = PRODUCTS.map((p) => p.name);
  protected readonly enquiryTypes = ['Export (buy from us)', 'Import (source for me)', 'Sample request', 'Partnership / Agent', 'Other'];
  protected readonly incoterms = ['FOB', 'CIF', 'CNF / CFR', 'EXW', 'DDP', 'Not sure'];
  protected readonly units = ['MT', 'KG', 'Pieces', 'Containers (20ft)', 'Containers (40ft)'];

  protected readonly status = signal<Status>('idle');
  protected readonly errorMsg = signal('');

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    company: [''],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.required, Validators.pattern(/^[+\d\s()-]{7,20}$/)]],
    country: ['', Validators.required],
    enquiryType: [this.enquiryTypes[0], Validators.required],
    product: [this.route.snapshot.queryParamMap.get('product') ?? '', Validators.required],
    quantity: [''],
    unit: ['MT'],
    destinationPort: [''],
    incoterm: ['FOB'],
    message: ['', [Validators.required, Validators.minLength(10)]],
    consent: [false, Validators.requiredTrue],
    botcheck: [''], // honeypot — real users never fill this
  });

  protected invalid(name: string): boolean {
    const c = this.form.get(name);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  protected async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    if (v.botcheck) return;

    const summary = [
      `Name: ${v.name}`,
      `Company: ${v.company || '-'}`,
      `Email: ${v.email}`,
      `Phone: ${v.phone}`,
      `Country: ${v.country}`,
      `Enquiry type: ${v.enquiryType}`,
      `Product: ${v.product}`,
      `Quantity: ${v.quantity || '-'} ${v.quantity ? v.unit : ''}`,
      `Destination port: ${v.destinationPort || '-'}`,
      `Incoterm: ${v.incoterm}`,
      '',
      v.message,
    ].join('\n');

    // No key configured → open the visitor's email app with the enquiry pre-filled.
    if (!this.site.web3formsAccessKey) {
      const subject = encodeURIComponent(`Enquiry: ${v.product} — ${v.name}`);
      window.location.href = `mailto:${this.site.email}?subject=${subject}&body=${encodeURIComponent(summary)}`;
      this.status.set('success');
      return;
    }

    this.status.set('sending');
    try {
      const res = await firstValueFrom(
        this.http.post<{ success: boolean; message?: string }>('https://api.web3forms.com/submit', {
          access_key: this.site.web3formsAccessKey,
          subject: `New enquiry: ${v.product} from ${v.name} (${v.country})`,
          from_name: this.site.company + ' Website',
          replyto: v.email,
          ...v,
          botcheck: undefined,
          consent: undefined,
        }),
      );
      if (res.success) {
        this.status.set('success');
        this.form.reset();
      } else {
        throw new Error(res.message ?? 'Submission failed');
      }
    } catch (e) {
      this.errorMsg.set(e instanceof Error ? e.message : 'Something went wrong.');
      this.status.set('error');
    }
  }

  protected whatsappLink(): string {
    const v = this.form.getRawValue();
    const text = `Hello ${this.site.company}, I'd like a quote for ${v.product || 'your products'}${v.quantity ? ` (${v.quantity} ${v.unit})` : ''}.`;
    return `https://wa.me/${this.site.whatsapp}?text=${encodeURIComponent(text)}`;
  }

  protected newEnquiry(): void {
    this.status.set('idle');
  }
}
