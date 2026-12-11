import { Component, inject } from '@angular/core';
import { AuthService } from '../core/services/auth.service';
import { UiService } from '../core/services/ui.service';

@Component({
  selector: 'app-topbar',
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.css',
})
export class TopbarComponent {
  auth = inject(AuthService);
  ui = inject(UiService);

  initials(): string {
    const nombre = this.auth.user()?.nombre;
    if (!nombre) return 'U';
    const parts = nombre.trim().split(/\s+/);
    return ((parts[0]?.charAt(0) || '') + (parts[1]?.charAt(0) || '')).toUpperCase();
  }

  logout() {
    this.auth.logout().subscribe();
  }
}
