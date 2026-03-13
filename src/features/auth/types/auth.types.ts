export interface User {
  id: string;
  email: string;
  name?: string;
}

export interface RegisterInput {
  email: string;
  password?: string; // Optional if using OAuth, required if local
  name?: string;
}

export interface LoginInput {
  email: string;
  password?: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  data: {
    user: User;
    token: string;
  };
}
