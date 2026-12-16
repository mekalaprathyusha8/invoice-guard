
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Invoice {
  id: string;
  vendor: string;
  invoiceNumber: string;
  date: string;
  amount: number;
  status: 'Ready for review' | 'Needs review' | 'Flagged';
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {

  stats = [
    { label: 'Total Invoices', value: 128, icon: '▤', color: 'blue' },
    { label: 'Ready for Review', value: 86, icon: '✓', color: 'green' },
    { label: 'Needs Attention', value: 27, icon: '!', color: 'orange' },
    { label: 'Flagged Invoices', value: 15, icon: '⚑', color: 'red' }
  ];

  invoices: Invoice[] = [
    {
      id: '1',
      vendor: 'ABC Office Supplies',
      invoiceNumber: 'INV-2026-001',
      date: '2026-12-14',
      amount: 12500,
      status: 'Ready for review'
    },
    {
      id: '2',
      vendor: 'Global IT Solutions',
      invoiceNumber: 'INV-2026-002',
      date: '2026-12-13',
      amount: 45000,
      status: 'Needs review'
    },
    {
      id: '3',
      vendor: 'City Transport Services',
      invoiceNumber: 'INV-2026-003',
      date: '2026-12-12',
      amount: 28000,
      status: 'Flagged'
    },
    {
      id: '4',
      vendor: 'Metro Stationery',
      invoiceNumber: 'INV-2026-004',
      date: '2026-12-11',
      amount: 8200,
      status: 'Ready for review'
    }
  ];

}
