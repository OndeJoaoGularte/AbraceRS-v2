import { CommonModule } from '@angular/common';
import { Component, inject, input, output, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { MembershipService } from '../../../../core/services/membership/membership';

function isValidCpf(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i++) sum += Number(digits[i]) * (10 - i);
  let check = (sum * 10) % 11;
  if (check === 10) check = 0;
  if (check !== Number(digits[9])) return false;

  sum = 0;
  for (let i = 0; i < 10; i++) sum += Number(digits[i]) * (11 - i);
  check = (sum * 10) % 11;
  if (check === 10) check = 0;
  return check === Number(digits[10]);
}

function isValidCnpj(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  if (digits.length !== 14 || /^(\d)\1{13}$/.test(digits)) return false;

  const calcDigit = (base: string, weights: number[]) => {
    const sum = base.split('').reduce((acc, num, i) => acc + Number(num) * weights[i], 0);
    const mod = sum % 11;
    return mod < 2 ? 0 : 11 - mod;
  };

  const d1 = calcDigit(digits.slice(0, 12), [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  const d2 = calcDigit(digits.slice(0, 13), [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]);
  return d1 === Number(digits[12]) && d2 === Number(digits[13]);
}

function cpfValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value || '').trim();
    if (!value) return null;
    return isValidCpf(value) ? null : { invalidCpf: true };
  };
}

function cnpjValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value || '').trim();
    if (!value) return null;
    return isValidCnpj(value) ? null : { invalidCnpj: true };
  };
}

function phoneValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value || '').trim();
    if (!value) return null;
    const digits = value.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 11 ? null : { invalidPhone: true };
  };
}

@Component({
  selector: 'app-junte-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './junte-form.html',
  styleUrl: './junte-form.scss',
})
export class JunteFormComponent {
  private fb = inject(FormBuilder);
  private membershipService = inject(MembershipService);

  activeForm = input<'associate' | 'volunteer' | null>(null);

  onBack = output<void>();

  isSubmitting = signal<boolean>(false);
  submittedSuccessfully = signal<boolean | null>(null);
  submittedFormType = signal<string>('');

  associateForm: FormGroup;
  volunteerForm: FormGroup;

  constructor() {
    this.associateForm = this.fb.group({
      person_type: ['PESSOA_FISICA', Validators.required],
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, phoneValidator()]],
      document: ['', [Validators.required, cpfValidator()]],
      contact_person: [''],
    });

    this.volunteerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, phoneValidator()]],
      cpf: ['', [Validators.required, cpfValidator()]],
      how_to_help: ['', Validators.required],
    });

    this.associateForm.get('person_type')?.valueChanges.subscribe((type) => {
      this.onPersonTypeChange(type);
    });
  }

  goBack(): void {
    this.submittedSuccessfully.set(null);
    this.associateForm.reset({ person_type: 'PESSOA_FISICA' });
    this.volunteerForm.reset();
    this.onBack.emit();
  }

  onPersonTypeChange(type: string): void {
    const contactPersonControl = this.associateForm.get('contact_person');
    const documentControl = this.associateForm.get('document');

    if (type === 'PESSOA_JURIDICA') {
      contactPersonControl?.setValidators([Validators.required]);
      documentControl?.setValidators([Validators.required, cnpjValidator()]);
    } else {
      contactPersonControl?.clearValidators();
      documentControl?.setValidators([Validators.required, cpfValidator()]);
    }

    contactPersonControl?.updateValueAndValidity();
    documentControl?.updateValueAndValidity();
  }

  isInvalid(form: FormGroup, controlName: string): boolean {
    const control = form.get(controlName);
    return !!control && control.invalid && (control.dirty || control.touched);
  }

  async onSubmit(): Promise<void> {
    const currentFormType = this.activeForm();
    const form = currentFormType === 'associate' ? this.associateForm : this.volunteerForm;

    if (form.invalid) {
      form.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    let result;

    if (currentFormType === 'associate') {
      this.submittedFormType.set('de associação');
      result = await this.membershipService.submitAssociateForm(form.value);
    } else {
      this.submittedFormType.set('de voluntariado');
      result = await this.membershipService.submitVolunteerForm(form.value);
    }

    this.submittedSuccessfully.set(result.success);
    this.isSubmitting.set(false);
  }
}