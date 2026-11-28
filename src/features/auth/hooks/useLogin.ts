import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../../store";
import { loginThunk } from "../redux/auth.slice";

export const useLogin = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { user, loading, error, isAuthenticated } = useSelector(
    (state: RootState) => state.auth,
  );

  const login = (payload: { email: string; password: string }) =>
    dispatch(loginThunk(payload));

  return { login, user, loading, error, isAuthenticated };
};