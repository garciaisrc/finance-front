import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  username = '';
  password = '';
  showPass = false;
  focusUsername = false;
  focusPass = false;
  error = signal('');
  loading = signal(false);

  onSubmit() {
    this.error.set('');
    this.loading.set(true);
    this.auth.login(this.username, this.password).subscribe({
      next: () => this.router.navigate(['/usuarios']),
      error: (err) => {
        this.error.set(err.error?.message || 'Credenciales inválidas');
        this.loading.set(false);
      },
    });
  }
}
