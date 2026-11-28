import axios from "axios";
import { API_ENDPOINTS } from "../../../constants/apiEndpoints.constant";

import type {
  LoginRequest,
  LoginResponse,
  RegisterClientRequest,
  RegisterEmployeeRequest,
  VerifyEmailRequest,
  ResendOtpRequest,
  ForgotPasswordRequest,
  VerifyResetOtpRequest,
  ResetPasswordRequest,
  ChangePasswordRequest,
  User,
} from "../types/auth.types";

const getData = <T>(response: any): T =>
  response?.data?.data ?? response?.data ?? response;

export const loginApi = async (payload: LoginRequest) => {
  const response = await axios.post(API_ENDPOINTS.AUTH.LOGIN, payload);
  return getData<LoginResponse>(response);
};

export const registerClientApi = async (
  payload: RegisterClientRequest,
) => {
  const response = await axios.post(
    API_ENDPOINTS.AUTH.REGISTER_CLIENT,
    payload,
  );
  return getData(response);
};

export const registerEmployeeApi = async (
  payload: RegisterEmployeeRequest,
) => {
  const response = await axios.post(
    API_ENDPOINTS.AUTH.REGISTER_EMPLOYEE,
    payload,
  );
  return getData(response);
};

export const verifyEmailApi = async (payload: VerifyEmailRequest) => {
  const response = await axios.post(
    API_ENDPOINTS.AUTH.VERIFY_EMAIL,
    payload,
  );
  return getData(response);
};

export const resendVerificationOtpApi = async (
  payload: ResendOtpRequest,
) => {
  const response = await axios.post(
    API_ENDPOINTS.AUTH.RESEND_VERIFICATION,
    payload,
  );
  return getData(response);
};

export const forgotPasswordApi = async (
  payload: ForgotPasswordRequest,
) => {
  const response = await axios.post(
    API_ENDPOINTS.AUTH.FORGOT_PASSWORD,
    payload,
  );
  return getData(response);
};

export const verifyResetOtpApi = async (
  payload: VerifyResetOtpRequest,
) => {
  const response = await axios.post(
    API_ENDPOINTS.AUTH.VERIFY_RESET_OTP,
    payload,
  );
  return getData(response);
};

export const resetPasswordApi = async (
  payload: ResetPasswordRequest,
) => {
  const response = await axios.post(
    API_ENDPOINTS.AUTH.RESET_PASSWORD,
    payload,
  );
  return getData(response);
};

export const changePasswordApi = async (
  payload: ChangePasswordRequest,
) => {
  const response = await axios.post(
    API_ENDPOINTS.AUTH.CHANGE_PASSWORD,
    payload,
  );
  return getData(response);
};

export const getCurrentUserApi = async () => {
  const response = await axios.get(API_ENDPOINTS.AUTH.ME);
  return getData<User>(response);
};

export const logoutApi = async () => {
  const response = await axios.post(API_ENDPOINTS.AUTH.LOGOUT);
  return getData(response);
};