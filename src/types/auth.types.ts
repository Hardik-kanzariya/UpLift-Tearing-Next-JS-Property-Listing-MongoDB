/* ================== USER ROLE ================== */
export type UserRole =
  | "admin"
  | "owner"
  | "service_provider"
  | "user"
  | "";

/* ================== USER TYPE ================== */
export interface UserType {
  data: null;
  username: string;
  _id: string;
  name: string;
  email: string;
  role: UserRole;
}

/* ================== AUTH CONTEXT ================== */
export interface AuthContextType {
  user: UserType | null;
  isLoggedIn: boolean;
  role: UserRole;
  loading: boolean;

  login: (formData: FormData) => Promise<any>;
  logout: () => Promise<void>;
  updateProfile: (data: { username?: string }) => Promise<UserType>;
}

/* ================== HEADER AUTH STATE ================== */
export interface HeaderAuthState {
  isLoggedIn: boolean;
  role: UserRole;
  registered: boolean;
}

/* ================== LOGIN / REGISTER ================== */
export interface LoginFormType {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token?: string;
  role?: UserRole;
}

export interface RegisterFormType {
  username: string;
  email: string;
  password: string;
  role: UserRole;
}

/* ================== LOGOUT RESPONSE ================== */
export interface LogoutResponse {
  success: boolean;
  message: string;
}


/* ========================== ADMIN TYPES ============================ */
export interface OwnerType {
  _id: string;
  username?: string;
  name?: string;
  email?: string;
}

export interface AdminPropertyType {
  _id: string;
  title: string;
  description?: string;
  address: string;
  price: number;
  isApproved: boolean;
  ownerId?: OwnerType | null;
}

export interface AdminEditForm {
  title: string;
  description: string;
  price: string;
  address: string;
}

export interface AdminPropertyContextType {
  properties: AdminPropertyType[];
  loading: boolean;

  removeProperty: (id: string) => Promise<void>;
  editProperty: (id: string, data: FormData) => Promise<void>;
  toggleApprove: (id: string) => Promise<void>;
}