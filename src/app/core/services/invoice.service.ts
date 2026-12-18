
import { Injectable } from '@angular/core';

export interface InvoiceRecord {
  id: string;
  vendor: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;
  amount: number;
  status: 'Ready for Review' | 'Needs Review' | 'Flagged';
  notes: string;
}

export interface ValidationResult {
  isValid: boolean;
  issues: string[];
  warnings: string[];
}

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {
  private readonly storageKey = 'invoice-guard-records';

  invoices: InvoiceRecord[] = this.loadInvoices();

  private loadInvoices(): InvoiceRecord[] {
    try {
      const savedInvoices = localStorage.getItem(this.storageKey);
      return savedInvoices ? JSON.parse(savedInvoices) : [];
    } catch {
      return [];
    }
  }

  private saveInvoices(): void {
    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.invoices)
    );
  }

  addInvoice(invoice: InvoiceRecord): void {
    this.invoices.unshift(invoice);
    this.saveInvoices();
  }

  getInvoices(): InvoiceRecord[] {
    return this.invoices;
  }

  isDuplicateInvoice(invoiceNumber: string): boolean {
    const normalizedNumber = invoiceNumber.trim().toLowerCase();

    return this.invoices.some(
      invoice =>
        invoice.invoiceNumber.trim().toLowerCase() === normalizedNumber
    );
  }

  validateInvoice(
    invoiceDate: string,
    dueDate: string,
    items: { description: string; quantity: number; unitPrice: number }[],
    tax: number
  ): ValidationResult {
    const issues: string[] = [];
    const warnings: string[] = [];

    if (!invoiceDate) {
      issues.push('Invoice date is missing.');
    }

    if (!dueDate) {
      warnings.push('Due date is missing.');
    }

    if (invoiceDate && dueDate && dueDate < invoiceDate) {
      issues.push('Due date cannot be earlier than invoice date.');
    }

    if (items.length === 0) {
      issues.push('At least one line item is required.');
    }

    items.forEach((item, index) => {
      if (!item.description.trim()) {
        issues.push(`Line item ${index + 1}: Description is missing.`);
      }

      if (!Number.isFinite(item.quantity) || item.quantity <= 0) {
        issues.push(`Line item ${index + 1}: Quantity must be greater than zero.`);
      }

      if (!Number.isFinite(item.unitPrice) || item.unitPrice < 0) {
        issues.push(`Line item ${index + 1}: Unit price cannot be negative.`);
      }
    });

    if (!Number.isFinite(tax) || tax < 0) {
      issues.push('Tax cannot be negative.');
    }

    return {
      isValid: issues.length === 0,
      issues,
      warnings
    };
  }
}
