import { Observable } from 'rxjs';
import { LoginResponse, Usuario } from '../models/usuario.model';

export abstract class AuthRepository {
  abstract login(username: string, password: string): Observable<LoginResponse>;
  abstract logout(): Observable<void>;
  abstract refresh(): Observable<LoginResponse>;
  abstract me(): Observable<Usuario>;
}
