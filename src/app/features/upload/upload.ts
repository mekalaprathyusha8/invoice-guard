
import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './upload.html',
  styleUrl: './upload.scss'
})
export class Upload implements OnDestroy {

  selectedFile: File | null = null;
  previewUrl: string | null = null;

  errorMessage = '';
  isDragging = false;

  readonly maxFileSize = 10 * 1024 * 1024; // 10 MB

  get isPdf(): boolean {
    return this.selectedFile?.type === 'application/pdf';
  }

  get isImage(): boolean {
    return !!this.selectedFile?.type.startsWith('image/');
  }

  get fileSize(): string {
    if (!this.selectedFile) {
      return '';
    }

    return (this.selectedFile.size / (1024 * 1024)).toFixed(2) + ' MB';
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (file) {
      this.processFile(file);
    }

    input.value = '';
  }

  processFile(file: File): void {
    this.errorMessage = '';

    const allowedTypes = [
      'application/pdf',
      'image/jpeg',
      'image/png'
    ];

    if (!allowedTypes.includes(file.type)) {
      this.errorMessage =
        'Unsupported file. Please upload a PDF, JPG or PNG.';
      return;
    }

    if (file.size === 0) {
      this.errorMessage = 'The selected file is empty.';
      return;
    }

    if (file.size > this.maxFileSize) {
      this.errorMessage = 'File size must not exceed 10 MB.';
      return;
    }

    this.clearPreview();

    this.selectedFile = file;
    this.previewUrl = URL.createObjectURL(file);
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = true;
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = false;
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragging = false;

    const file = event.dataTransfer?.files[0];

    if (file) {
      this.processFile(file);
    }
  }

  removeFile(): void {
    this.selectedFile = null;
    this.errorMessage = '';

    this.clearPreview();
  }

  private clearPreview(): void {
    if (this.previewUrl) {
      URL.revokeObjectURL(this.previewUrl);
      this.previewUrl = null;
    }
  }

  ngOnDestroy(): void {
    this.clearPreview();
  }
}
