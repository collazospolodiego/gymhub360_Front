import {
  Component, Input, Output, EventEmitter,
  ContentChildren, QueryList, AfterContentInit,
  TemplateRef, Directive
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { SelectionModel } from '@angular/cdk/collections';

import { LoaderComponent } from '../loader/loader.component';
import { EmptyStateComponent } from '../empty-state/empty-state.component';
import type { TableColumn, PaginationMeta } from '../../models/api.model';

@Directive({ selector: '[appTableCell]', standalone: true })
export class TableCellDirective {
  @Input('appTableCell') columnKey = '';
  constructor(public template: TemplateRef<unknown>) {}
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatSortModule,
    MatCheckboxModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    LoaderComponent,
    EmptyStateComponent,
  ],
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss'],
})
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export class DataTableComponent<T = any> implements AfterContentInit {
  @Input({ required: true }) columns: TableColumn[] = [];
  @Input({ required: true }) data: T[] = [];
  @Input() loading  = false;
  @Input() selectable = false;
  @Input() emptyIcon  = 'table_view';
  @Input() emptyTitle = 'Sin resultados';
  @Input() emptyDescription = 'No se encontraron registros.';
  @Input() emptyActionLabel = '';

  @Output() rowClick     = new EventEmitter<T>();
  @Output() sortChange   = new EventEmitter<Sort>();
  @Output() selectionChange = new EventEmitter<T[]>();
  @Output() emptyAction  = new EventEmitter<void>();

  @ContentChildren(TableCellDirective) cellTemplates!: QueryList<TableCellDirective>;

  selection = new SelectionModel<T>(true, []);
  templateMap: Record<string, TemplateRef<unknown>> = {};

  get displayedColumns(): string[] {
    const cols = this.columns.map(c => c.key as string);
    if (this.selectable) return ['select', ...cols];
    return cols;
  }

  ngAfterContentInit(): void {
    this.cellTemplates.forEach(d => {
      this.templateMap[d.columnKey] = d.template;
    });
  }

  isAllSelected(): boolean {
    return this.selection.selected.length === this.data.length;
  }

  toggleAll(): void {
    if (this.isAllSelected()) {
      this.selection.clear();
    } else {
      this.selection.select(...this.data);
    }
    this.selectionChange.emit(this.selection.selected);
  }

  onRowClick(row: T): void {
    this.rowClick.emit(row);
  }

  onSortChange(sort: Sort): void {
    this.sortChange.emit(sort);
  }

  getColumnTemplate(key: string): TemplateRef<unknown> | null {
    return this.templateMap[key] ?? null;
  }

  getCellValue(row: T, key: string): unknown {
    return key.split('.').reduce((obj: unknown, k) => {
      return (obj && typeof obj === 'object') ? (obj as Record<string, unknown>)[k] : undefined;
    }, row);
  }
}
