import { Component } from '@angular/core';
import {
  FormBuilder,
  Validators,
  ReactiveFormsModule,
  FormControl,
  FormGroup,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { FormFieldComponent } from '../../shared/components/form-field/form-field.component';

interface SignUpForm {
  firstName: FormControl<string>;
  secondName: FormControl<string>;
  lastName: FormControl<string>;
  username: FormControl<string>;
  password: FormControl<string>;
  email: FormControl<string>;
  phone: FormControl<string>;
  secondPhone: FormControl<string>;
  country: FormControl<string>;
  city: FormControl<string>;
  address: FormControl<string>;
  status: FormControl<string>;
  image: FormControl<File | null>;
  nickname: FormControl<string>;
  gender: FormControl<string>;
  dob: FormControl<string>;
}

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormFieldComponent],
  templateUrl: './sign-up.component.html',
})
export class SignUpComponent {
  signUpForm: FormGroup<SignUpForm>;

  constructor(private fb: FormBuilder) {
    this.signUpForm = this.fb.nonNullable.group({
      firstName: ['', Validators.required],
      secondName: [''],
      lastName: ['', Validators.required],
      username: ['', [Validators.required, Validators.minLength(4)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.pattern(/^[0-9]{10,15}$/), Validators.required]],
      secondPhone: [''],
      country: ['', Validators.required],
      city: ['', Validators.required],
      address: ['', Validators.required],
      status: ['', Validators.required],
      image: this.fb.control<File | null>(null),
      nickname: [''],
      gender: ['', Validators.required],
      dob: ['', Validators.required],
    });
  }

  control<K extends keyof SignUpForm>(name: K): SignUpForm[K] {
    return this.signUpForm.controls[name];
  }

  onSubmit() {
    if (this.signUpForm.invalid) {
      this.signUpForm.markAllAsTouched();
      return;
    }

    console.log(this.signUpForm.value);
  }
}
