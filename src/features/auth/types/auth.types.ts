export type UserRole = "CLIENT" | "EMPLOYEE" | "ADMIN";

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    isVerified: boolean;
    isApproved: boolean;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    user: User;
    token: string;
}

export interface RegisterClientRequest {
    name: string;
    email: string;
    password: string;
}

export interface RegisterEmployeeRequest {
    name: string;
    email: string;
    password: string;
}

export interface VerifyEmailRequest {
    email: string;
    otp: string
}

export interface ResendOtpRequest {
    email: string;
}

export interface ForgotPasswordRequest {
    email: string;
}

export interface VerifyResetOtpRequest {
    email: string;
    otp: string;
}

export interface ResetPasswordRequest {
    token: string;
    password: string;
}

export interface ChangePasswordRequest {
    currentPassword: string;
    newPassword: string;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export interface AuthState {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;
}