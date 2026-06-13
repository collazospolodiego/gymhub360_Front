import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule],
  template: `
    <div class="search-bar">
      <mat-form-field appearance="outline" subscriptSizing="dynamic">
        <mat-icon matPrefix>search</mat-icon>
        <input
          matInput
          type="text"
          [placeholder]="placeholder"
          [(ngModel)]="value"
          (ngModelChange)="onInput($event)"
        />
        @if (value) {
          <button matSuffix mat-icon-button (click)="clear()" aria-label="Limpiar búsqueda">
            <mat-icon>close</mat-icon>
          </button>
        }
      </mat-form-field>
    </div>
  `,
  styles: [`
    .search-bar { width: 100%; max-width: 400px; }
    .search-bar mat-form-field { width: 100%; }
  `]
})
export class SearchBarComponent implements OnInit, OnDestroy {
  @Input() placeholder = 'Buscar...';
  @Input() debounce    = 300;
  @Input() initialValue = '';
  @Output() searched   = new EventEmitter<string>();

  value = '';
  private readonly search$ = new Subject<string>();
  private readonly destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.value = this.initialValue;
    this.search$.pipe(
      debounceTime(this.debounce),
      distinctUntilChanged(),
      takeUntil(this.destroy$)
    ).subscribe(term => this.searched.emit(term));
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onInput(value: string): void {
    this.search$.next(value);
  }

  clear(): void {
    this.value = '';
    this.searched.emit('');
  }
}
