export interface Usuario {
  id: number;
  username: string;
  email: string;
  nombre: string;
  activo: boolean;
}

export interface LoginResponse {
  user: Usuario;
  expires_in: number;
}
