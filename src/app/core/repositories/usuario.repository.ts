import { Observable } from 'rxjs';
import { Usuario } from '../models/usuario.model';

export abstract class UsuarioRepository {
  abstract getAll(): Observable<Usuario[]>;
  abstract getById(id: number): Observable<Usuario>;
  abstract create(data: { username: string; email: string; password: string; nombre: string }): Observable<Usuario>;
  abstract update(id: number, data: { email: string; nombre: string; activo: boolean }): Observable<Usuario>;
  abstract delete(id: number): Observable<void>;
}
