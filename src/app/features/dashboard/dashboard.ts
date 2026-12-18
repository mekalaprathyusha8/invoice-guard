
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  InvoiceService,
  InvoiceRecord
} from '../../core/services/invoice.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {

  constructor(private invoiceService: InvoiceService) {}

  get invoices(): InvoiceRecord[] {
    return this.invoiceService.getInvoices().slice(0, 4);
  }

  get totalInvoices(): number {
    return this.invoiceService.getInvoices().length;
  }

  get readyCount(): number {
    return this.invoiceService.getInvoices().filter(
      invoice => invoice.status === 'Ready for Review'
    ).length;
  }

  get reviewCount(): number {
    return this.invoiceService.getInvoices().filter(
      invoice => invoice.status === 'Needs Review'
    ).length;
  }

  get flaggedCount(): number {
    return this.invoiceService.getInvoices().filter(
      invoice => invoice.status === 'Flagged'
    ).length;
  }

  get stats() {
    return [
      {
        label: 'Total Invoices',
        value: this.totalInvoices,
        icon: '▤',
        color: 'blue'
      },
      {
        label: 'Ready for Review',
        value: this.readyCount,
        icon: '✓',
        color: 'green'
      },
      {
        label: 'Needs Attention',
        value: this.reviewCount,
        icon: '!',
        color: 'orange'
      },
      {
        label: 'Flagged Invoices',
        value: this.flaggedCount,
        icon: '⚑',
        color: 'red'
      }
    ];
  }
}
