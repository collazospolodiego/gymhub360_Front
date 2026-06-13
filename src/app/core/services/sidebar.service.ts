import { Injectable, signal, computed, inject } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class SidebarService {
  private readonly breakpointObserver = inject(BreakpointObserver);

  private readonly isMobile = toSignal(
    this.breakpointObserver.observe([Breakpoints.XSmall, Breakpoints.Small]).pipe(
      map(state => state.matches)
    ),
    { initialValue: false }
  );

  private readonly _collapsed = signal(false);
  private readonly _mobileOpen = signal(false);

  readonly collapsed   = this._collapsed.asReadonly();
  readonly mobileOpen  = this._mobileOpen.asReadonly();

  readonly sidebarMode = computed<'side' | 'over'>(() =>
    this.isMobile() ? 'over' : 'side'
  );

  toggle(): void {
    if (this.isMobile()) {
      this._mobileOpen.update(v => !v);
    } else {
      this._collapsed.update(v => !v);
    }
  }

  collapse(): void {
    this._collapsed.set(true);
  }

  expand(): void {
    this._collapsed.set(false);
  }

  closeMobile(): void {
    this._mobileOpen.set(false);
  }
}
