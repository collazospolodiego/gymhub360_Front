import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDividerModule } from '@angular/material/divider';

import { AuthService } from '../../core/auth/auth.service';
import { ThemeService } from '../../core/services/theme.service';
import { NotificationService } from '../../core/services/notification.service';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';
import { AvatarComponent } from '../../shared/components/avatar/avatar.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatTabsModule,
    MatDividerModule,
    PageHeaderComponent,
    AvatarComponent,
  ],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent {
  private readonly fb     = inject(FormBuilder);
  readonly auth           = inject(AuthService);
  readonly theme          = inject(ThemeService);
  private readonly notify = inject(NotificationService);

  readonly saving = signal(false);

  readonly profileForm = this.fb.group({
    firstName: [this.auth.currentUser()?.firstName ?? '', Validators.required],
    lastName:  [this.auth.currentUser()?.lastName  ?? '', Validators.required],
    email:     [this.auth.currentUser()?.email     ?? '', [Validators.required, Validators.email]],
    phone:     [''],
    bio:       [''],
  });

  readonly passwordForm = this.fb.group({
    currentPassword:    ['', Validators.required],
    newPassword:        ['', [Validators.required, Validators.minLength(8)]],
    newPasswordConfirm: ['', Validators.required],
  });

  onSaveProfile(): void {
    if (this.profileForm.invalid) return;
    this.saving.set(true);
    setTimeout(() => {
      this.saving.set(false);
      this.notify.success('Perfil actualizado correctamente.');
    }, 800);
  }

  onChangePassword(): void {
    if (this.passwordForm.invalid) return;
    this.saving.set(true);
    setTimeout(() => {
      this.saving.set(false);
      this.notify.success('Contraseña actualizada correctamente.');
      this.passwordForm.reset();
    }, 800);
  }

  get userDisplayName(): string {
    const u = this.auth.currentUser();
    return u ? `${u.firstName} ${u.lastName}` : '';
  }
}
