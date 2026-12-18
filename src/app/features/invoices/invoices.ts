
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  InvoiceService,
  InvoiceRecord
} from '../../core/services/invoice.service';

@Component({
  selector: 'app-invoices',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './invoices.html',
  styleUrl: './invoices.scss'
})
export class Invoices {
  searchTerm = '';
  selectedStatus = 'All';

  constructor(private invoiceService: InvoiceService) {}

  get invoices(): InvoiceRecord[] {
    return this.invoiceService.getInvoices();
  }

  get filteredInvoices(): InvoiceRecord[] {
    return this.invoices.filter(invoice => {
      const search = this.searchTerm.toLowerCase();

      const matchesSearch =
        invoice.vendor.toLowerCase().includes(search) ||
        invoice.invoiceNumber.toLowerCase().includes(search);

      const matchesStatus =
        this.selectedStatus === 'All' ||
        invoice.status === this.selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }

  get totalAmount(): number {
    return this.invoices.reduce(
      (total, invoice) => total + invoice.amount,
      0
    );
  }

  get readyCount(): number {
    return this.invoices.filter(
      invoice => invoice.status === 'Ready for Review'
    ).length;
  }

  get reviewCount(): number {
    return this.invoices.filter(
      invoice => invoice.status === 'Needs Review'
    ).length;
  }

  get flaggedCount(): number {
    return this.invoices.filter(
      invoice => invoice.status === 'Flagged'
    ).length;
  }
}
