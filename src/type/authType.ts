export interface LoginCredentials {
  identifier: string; // phone or email or member id
  password: string;
  rememberMe?: boolean;
}

export interface RegisterFormData {
  fullName: string;
  phone: string;
  email?: string;
  farmName?: string;
  province?: string;
  password: string;
  confirmPassword: string;
  accountType: "buyer" | "breeder";
  acceptTerms: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  role: "admin" | "breeder" | "buyer" | "guest";
  memberCode?: string;
  phone?: string;
  farmName?: string;
  avatarUrl?: string;
  vipTier?: "regular" | "gold" | "platinum";
}

export interface AuthState {
  isAuthenticated: boolean;
  user: UserProfile | null;
  isLoading: boolean;
  error: string | null;
}
