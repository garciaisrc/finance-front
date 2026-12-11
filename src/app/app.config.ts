import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { AuthRepository } from './core/repositories/auth.repository';
import { HttpAuthRepository } from './core/repositories/impl/http-auth.repository';
import { UsuarioRepository } from './core/repositories/usuario.repository';
import { HttpUsuarioRepository } from './core/repositories/impl/http-usuario.repository';
import { CreditoRepository } from './core/repositories/credito.repository';
import { HttpCreditoRepository } from './core/repositories/impl/http-credito.repository';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    { provide: AuthRepository, useClass: HttpAuthRepository },
    { provide: UsuarioRepository, useClass: HttpUsuarioRepository },
    { provide: CreditoRepository, useClass: HttpCreditoRepository },
  ]
};
