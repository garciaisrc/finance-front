import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { AuthRepository } from '../auth.repository';
import { LoginResponse, Usuario } from '../../models/usuario.model';

@Injectable({ providedIn: 'root' })
export class HttpAuthRepository extends AuthRepository {
  private readonly api = environment.apiUrl;

  constructor(private http: HttpClient) {
    super();
  }

  login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.api}/login`, { username, password }, { withCredentials: true });
  }

  logout(): Observable<void> {
    return this.http.post<void>(`${this.api}/logout`, {}, { withCredentials: true });
  }

  refresh(): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.api}/refresh`, {}, { withCredentials: true });
  }

  me(): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.api}/me`, { withCredentials: true });
  }
}
