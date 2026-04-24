import { Component, Input } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './form-field.component.html',
})
export class FormFieldComponent {
  @Input({ required: true }) control!: FormControl;

  @Input() type: string = 'text';
  @Input() placeholder: string = '';
  @Input() options: { value: string; label: string }[] = [];

  get showError(): boolean {
    return this.control.touched && this.control.invalid;
  }
  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.control.setValue(input.files[0]);
    }
  }
}
