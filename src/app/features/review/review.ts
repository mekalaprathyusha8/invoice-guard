
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { InvoiceService } from '../../core/services/invoice.service';

interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
}

@Component({
  selector: 'app-review',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './review.html',
  styleUrl: './review.scss'
})
export class Review {
  vendorName = '';
  invoiceNumber = '';
  invoiceDate = '';
  dueDate = '';
  duplicateError = '';
  validationIssues: string[] = [];
 validationWarnings: string[] = [];

  items: InvoiceItem[] = [
    { description: '', quantity: 1, unitPrice: 0 }
  ];

  tax = 0;
  notes = '';
  submitted = false;

  constructor(
    private invoiceService: InvoiceService,
    private router: Router
  ) { }

  get subtotal(): number {
    return this.items.reduce(
      (total, item) => total + item.quantity * item.unitPrice,
      0
    );
  }

  get total(): number {
    return this.subtotal + Number(this.tax || 0);
  }

  get hasMissingFields(): boolean {
    return (
      !this.vendorName.trim() ||
      !this.invoiceNumber.trim() ||
      !this.invoiceDate ||
      this.items.some(
        item =>
          !item.description.trim() ||
          item.quantity <= 0 ||
          item.unitPrice < 0
      )
    );
  }

  addItem(): void {
    this.items.push({
      description: '',
      quantity: 1,
      unitPrice: 0
    });
  }

  removeItem(index: number): void {
    if (this.items.length > 1) {
      this.items.splice(index, 1);
    }
  }


  submitForReview(): void {
    this.submitted = true;
    this.duplicateError = '';
    this.validationIssues = [];
    this.validationWarnings = [];

    if (this.hasMissingFields) {
      return;
    }

    if (this.invoiceService.isDuplicateInvoice(this.invoiceNumber)) {
      this.duplicateError =
        'Duplicate invoice number! An invoice with this number already exists.';
      return;
    }

    const validation = this.invoiceService.validateInvoice(
      this.invoiceDate,
      this.dueDate,
      this.items,
      this.tax
    );

    this.validationIssues = validation.issues;
    this.validationWarnings = validation.warnings;

    if (!validation.isValid) {
      return;
    }

    this.invoiceService.addInvoice({
      id: crypto.randomUUID(),
      vendor: this.vendorName.trim(),
      invoiceNumber: this.invoiceNumber.trim(),
      invoiceDate: this.invoiceDate,
      dueDate: this.dueDate,
      amount: this.total,
      status: validation.warnings.length > 0
        ? 'Needs Review'
        : 'Ready for Review',
      notes: this.notes
    });

    this.router.navigate(['/invoices']);
  }

}
