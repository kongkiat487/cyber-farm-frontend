export interface LoginCredentials {
  identifier: string; // phone or email or member id
  password: string;
  rememberMe?: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  role: "admin" | "breeder" | "buyer" | "guest";
  memberCode?: string;
  phone?: string;
  avatarUrl?: string;
  vipTier?: "regular" | "gold" | "platinum";
}

export interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
  isLoading: boolean;
  error: string | null;
}
