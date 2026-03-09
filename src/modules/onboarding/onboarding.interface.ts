export interface JwtPayload {
  sub: number;
  email: string;
  username: string;
}

export interface AuthResponse {
  message: string;
  accessToken?: string;
  user?: {
    id: number;
    username: string;
    email: string;
    firstname: string;
    lastname: string;
  };
}

