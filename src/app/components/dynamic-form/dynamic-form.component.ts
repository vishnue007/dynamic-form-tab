import { ChangeDetectionStrategy, Component, effect, input, OnInit, output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, ValidatorFn, Validators } from '@angular/forms';
import { NgFor, NgIf, NgSwitch, NgSwitchCase } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';

export interface DynamicFieldSchema {
  type: 'text' | 'email' | 'password' | 'checkbox';
  label: string;
  name: string;
  required?: boolean;
}

@Component({
  selector: 'app-dynamic-form',
  standalone: true,
  imports: [
    ReactiveFormsModule, 
    NgFor, 
    NgIf, 
    NgSwitch, 
    NgSwitchCase, 
    MatFormFieldModule, 
    MatInputModule, 
    MatCheckboxModule, 
    MatButtonModule
  ],
  templateUrl: './dynamic-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DynamicFormComponent implements OnInit {
  schema = input.required<DynamicFieldSchema[]>();
  initialValues = input<Record<string, unknown>>();

  // Outputs
  submitted = output<Record<string, unknown>>();
  valueChanges = output<Record<string, unknown>>();

  form!: FormGroup;

  constructor(private readonly formBuilder: FormBuilder) {
    // Rebuild form when schema changes
    effect(() => {
      const currentSchema = this.schema();
      if (currentSchema) {
        this.buildForm();
      }
    });
  }

  ngOnInit(): void {
    this.buildForm();
  }

  private buildForm(): void {
    if (!this.schema()) return;

    const formGroup: Record<string, FormControl<any>> = {};

    // Build form controls from schema
    for (const field of this.schema()) {
      const validators: ValidatorFn[] = [];
      
      // Add required validator
      if (field.required) {
        validators.push(Validators.required);
      }
      
      // Add email validator
      if (field.type === 'email') {
        validators.push(Validators.email);
      }

      // Set initial value based on field type
      let defaultValue: unknown = '';
      if (field.type === 'checkbox') {
        defaultValue = false;
      }

      formGroup[field.name] = new FormControl(defaultValue, validators);
    }

    this.form = this.formBuilder.group(formGroup);

    // Restore initial values if provided
    if (this.initialValues()) {
      this.form.patchValue(this.initialValues()!);
    }

    // Subscribe to value changes
    this.form.valueChanges.subscribe(value => {
      this.valueChanges.emit(value);
    });
  }

  // Track by function for ngFor optimization
  protected trackByName = (_: number, item: DynamicFieldSchema) => item.name;

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.submitted.emit(this.form.value);
  }
}


