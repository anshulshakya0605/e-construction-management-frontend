import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../../store";
import { logoutThunk } from "../redux/auth.slice";

export const useLogout = () => {
  const dispatch = useDispatch<AppDispatch>();

  return () => dispatch(logoutThunk());
};