export interface UserInfo {
  id: string;
  email: string;
  username: string;
  roles?: string[];
}

export interface AuthState {
  accessToken: string | null;
  user: UserInfo | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginResponse {
  data: {
    accessToken: string;
    user: UserInfo;
  };
}

export interface RegisterResponse {
  data: {
    accessToken: string;
    user: UserInfo;
  };
}

export interface RegisterRequest {
  email: string;
  password?: string;
  username?: string;
}

export interface LoginRequest {
  email: string;
  password?: string;
}
