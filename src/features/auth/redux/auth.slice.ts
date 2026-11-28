import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import {
  loginApi,
  registerClientApi,
  registerEmployeeApi,
  logoutApi,
  getCurrentUserApi,
} from "../api/auth.api";

import type {
  AuthState,
  LoginRequest,
  RegisterClientRequest,
  RegisterEmployeeRequest,
  LoginResponse,
} from "../types/auth.types";

const initialState: AuthState = {
  user: null,
  token: sessionStorage.getItem("token"),
  isAuthenticated: Boolean(sessionStorage.getItem("token")),
  loading: false,
  error: null,
};

const getErrorMessage = (error: unknown): string => {
  if (typeof error === "object" && error !== null && "response" in error) {
    const axiosError = error as {
      response?: { data?: { message?: string } };
    };

    return axiosError.response?.data?.message ?? "Something went wrong";
  }

  return error instanceof Error ? error.message : "Something went wrong";
};

export const loginThunk = createAsyncThunk<
  LoginResponse,
  LoginRequest,
  { rejectValue: string }
>("auth/login", async (payload, { rejectWithValue }) => {
  try {
    return await loginApi(payload);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const registerClientThunk = createAsyncThunk<
  unknown,
  RegisterClientRequest,
  { rejectValue: string }
>("auth/registerClient", async (payload, { rejectWithValue }) => {
  try {
    return await registerClientApi(payload);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const registerEmployeeThunk = createAsyncThunk<
  unknown,
  RegisterEmployeeRequest,
  { rejectValue: string }
>("auth/registerEmployee", async (payload, { rejectWithValue }) => {
  try {
    return await registerEmployeeApi(payload);
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const fetchCurrentUserThunk = createAsyncThunk(
  "auth/currentUser",
  async (_, { rejectWithValue }) => {
    try {
      return await getCurrentUserApi();
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const logoutThunk = createAsyncThunk(
  "auth/logout",
  async () => {
    try {
      await logoutApi();
    } finally {
      sessionStorage.removeItem("token");
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearAuthError: (state) => {
      state.error = null;
    },

    clearAuth: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.loading = false;
      state.error = null;

      sessionStorage.removeItem("token");
    },
  },

  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.loading = false;

        state.token = action.payload.token;
        state.user = action.payload.user;
        state.isAuthenticated = true;

        sessionStorage.setItem("token", action.payload.token);
      })
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Login failed";
      })

      // Client registration
      .addCase(registerClientThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerClientThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registerClientThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Registration failed";
      })

      // Employee registration
      .addCase(registerEmployeeThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerEmployeeThunk.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registerEmployeeThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Registration failed";
      })

      // Current user
      .addCase(fetchCurrentUserThunk.fulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(fetchCurrentUserThunk.rejected, (state) => {
        state.user = null;
        state.isAuthenticated = false;
      })

      // Logout
      .addCase(logoutThunk.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.loading = false;
      });
  },
});

export const { clearAuthError, clearAuth } = authSlice.actions;

export default authSlice.reducer;