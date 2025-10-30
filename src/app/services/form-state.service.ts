import { Injectable } from '@angular/core';

export type TabId = 'A' | 'B';
export type FormState = Record<string, unknown>;

@Injectable({ providedIn: 'root' })
export class FormStateService {
  private readonly storageKeyPrefix = 'form_state_';

  constructor() {}

  /**
   * Get saved state for a specific tab
   */
  getSnapshot(tab: TabId): FormState {
    const saved = localStorage.getItem(`${this.storageKeyPrefix}${tab}`);
    return saved ? JSON.parse(saved) : {};
  }

  /**
   * Save state for a specific tab
   */
  setState(tab: TabId, value: FormState): void {
    localStorage.setItem(`${this.storageKeyPrefix}${tab}`, JSON.stringify(value));
  }

  /**
   * Clear state for a specific tab
   */
  clearState(tab: TabId): void {
    localStorage.removeItem(`${this.storageKeyPrefix}${tab}`);
  }

  /**
   * Clear all states
   */
  clearAllStates(): void {
    this.clearState('A');
    this.clearState('B');
  }
}
