import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { loginService } from "../../features/auth/services/authService";

const userFromStorage = localStorage.getItem("user");
const tokenFromStorage = localStorage.getItem("token");

const initialState = {
  user:  userFromStorage || null,
  token: tokenFromStorage || null,
  isSessionExpired: false,
  status: "idle",
  error: null,
};

export const loginAsync = createAsyncThunk(
  "auth/login",
  async (loginData, thunkAPI) => {
    try {
      const response = await loginService (
        loginData?.username,
        loginData?.password
      );
      
      localStorage.setItem("user", JSON.stringify(response.data.user));
      localStorage.setItem("token", response.data.access_token);

      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || { message: "Login failed" }
      );
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isSessionExpired = false;
      localStorage.removeItem("user");
      localStorage.removeItem("token");
    },
    setSessionExpired: (state, action) => {
      state.isSessionExpired = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginAsync.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.user = action.payload.data.user;
        state.token = action.payload.data.access_token;
        state.error = null;
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.status = "failed";
        state.error =  null;
      });
  },
});

export const { logout, setSessionExpired } = authSlice.actions;
const authReducer = authSlice.reducer;
export default authReducer;