import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { DynamicFormComponent, DynamicFieldSchema } from './components/dynamic-form/dynamic-form.component';
import { FormStateService, TabId } from './services/form-state.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  imports: [DynamicFormComponent, MatSnackBarModule, MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  // Current active tab
  protected readonly activeTab = signal<TabId>('A');

  // Form schemas
  protected readonly schemaA: DynamicFieldSchema[] = [
    { type: 'text', label: 'Full Name', name: 'fullName', required: true },
    { type: 'email', label: 'Email', name: 'email' },
    { type: 'checkbox', label: 'Subscribe', name: 'subscribe' }
  ];

  protected readonly schemaB: DynamicFieldSchema[] = [
    { type: 'text', label: 'Username', name: 'username', required: true },
    { type: 'password', label: 'Password', name: 'password', required: true },
    { type: 'checkbox', label: 'Remember Me', name: 'remember' }
  ];

  // Computed schema based on active tab
  protected readonly currentSchema = computed(() => 
    this.activeTab() === 'A' ? this.schemaA : this.schemaB
  );

  constructor(
    private readonly formState: FormStateService,
    private readonly snackBar: MatSnackBar
  ) {}

  // Switch tabs
  protected switchTab(tab: TabId): void {
    this.activeTab.set(tab);
  }

  // Handle form submission
  protected onFormSubmit(value: Record<string, unknown>): void {
    const tabName = this.activeTab() === 'A' ? 'Form A' : 'Form B';
    console.log(`${tabName} submitted:`, value);
    this.snackBar.open(`${tabName} submitted successfully!`, 'Close', { duration: 3000 });
  }

  // Handle value changes
  protected onValueChange(value: Record<string, unknown>): void {
    this.formState.setState(this.activeTab(), value);
  }

  // Get initial values for current tab
  protected getInitialValues(): Record<string, unknown> {
    return this.formState.getSnapshot(this.activeTab());
  }
}
