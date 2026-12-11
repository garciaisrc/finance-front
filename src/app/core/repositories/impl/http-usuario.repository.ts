import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { UsuarioRepository } from '../usuario.repository';
import { Usuario } from '../../models/usuario.model';

@Injectable({ providedIn: 'root' })
export class HttpUsuarioRepository extends UsuarioRepository {
  private readonly api = `${environment.apiUrl}/usuarios`;

  constructor(private http: HttpClient) {
    super();
  }

  getAll(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.api);
  }

  getById(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.api}/${id}`);
  }

  create(data: { username: string; email: string; password: string; nombre: string }): Observable<Usuario> {
    return this.http.post<Usuario>(this.api, data);
  }

  update(id: number, data: { email: string; nombre: string; activo: boolean }): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.api}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
}
