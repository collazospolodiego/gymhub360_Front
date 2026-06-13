import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

import type { Plan } from '../../shared/models/plan.model';

@Component({
  selector: 'app-plans',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, PageHeaderComponent],
  templateUrl: './plans.component.html',
  styleUrls: ['./plans.component.scss'],
})
export class PlansComponent {
  readonly plans = signal<Plan[]>([
    {
      id: '1', name: 'Básico', description: 'Ideal para empezar tu transformación.',
      price: 49, currency: 'USD', interval: 'monthly', trialDays: 7, isPopular: false, sortOrder: 1, status: 'active',
      features: [
        { key: 'students',  label: 'Alumnos',           included: true,  limit: 5  },
        { key: 'routines',  label: 'Rutinas ilimitadas', included: true              },
        { key: 'diets',     label: 'Planes de dieta',    included: false             },
        { key: 'reports',   label: 'Reportes',           included: false             },
        { key: 'support',   label: 'Soporte por email',  included: true              },
      ],
      createdAt: '', updatedAt: '',
    },
    {
      id: '2', name: 'Profesional', description: 'Para entrenadores en crecimiento.',
      price: 99, currency: 'USD', interval: 'monthly', trialDays: 14, isPopular: true, sortOrder: 2, status: 'active',
      features: [
        { key: 'students',  label: 'Alumnos',             included: true, limit: 25 },
        { key: 'routines',  label: 'Rutinas ilimitadas',   included: true            },
        { key: 'diets',     label: 'Planes de dieta',      included: true            },
        { key: 'reports',   label: 'Reportes avanzados',   included: true            },
        { key: 'support',   label: 'Soporte prioritario',  included: true            },
        { key: 'payments',  label: 'Gestión de pagos',     included: true            },
      ],
      createdAt: '', updatedAt: '',
    },
    {
      id: '3', name: 'Enterprise', description: 'Solución completa para grandes equipos.',
      price: 199, currency: 'USD', interval: 'monthly', trialDays: 30, isPopular: false, sortOrder: 3, status: 'active',
      features: [
        { key: 'students',  label: 'Alumnos ilimitados',   included: true            },
        { key: 'routines',  label: 'Rutinas ilimitadas',   included: true            },
        { key: 'diets',     label: 'Planes de dieta',      included: true            },
        { key: 'reports',   label: 'Reportes + Analytics', included: true            },
        { key: 'support',   label: 'Soporte 24/7',         included: true            },
        { key: 'payments',  label: 'Gestión de pagos',     included: true            },
        { key: 'white',     label: 'White-label',          included: true            },
        { key: 'api',       label: 'Acceso API',           included: true            },
      ],
      createdAt: '', updatedAt: '',
    },
  ]);

  getIntervalLabel(i: string): string {
    return { monthly: '/mes', quarterly: '/trimestre', semi_annual: '/semestre', annual: '/año' }[i] ?? '';
  }
}
