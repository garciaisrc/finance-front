import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { AuthRepository } from '../repositories/auth.repository';
import { Usuario } from '../models/usuario.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUser = signal<Usuario | null>(null);

  user = this.currentUser.asReadonly();
  isAuthenticated = computed(() => !!this.currentUser());

  constructor(
    private repository: AuthRepository,
    private router: Router
  ) {
    // Solo memoria: el estado de sesion no se persiste en storage.
    // Al recargar la pagina, el guard llama a /me (cookie HttpOnly) para rehidratar.
  }

  login(username: string, password: string) {
    return this.repository.login(username, password).pipe(tap((res) => this.currentUser.set(res.user)));
  }

  logout() {
    return this.repository.logout().pipe(
      tap(() => {
        this.currentUser.set(null);
        this.router.navigate(['/auth/login']);
      })
    );
  }

  refresh() {
    return this.repository.refresh().pipe(tap((res) => this.currentUser.set(res.user)));
  }

  me() {
    return this.repository.me().pipe(tap((usuario) => this.currentUser.set(usuario)));
  }
}
