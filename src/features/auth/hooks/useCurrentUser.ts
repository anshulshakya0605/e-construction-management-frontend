import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../../store";
import { fetchCurrentUserThunk } from "../redux/auth.slice";

export const useCurrentUser = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { user, isAuthenticated, loading } = useSelector(
    (state: RootState) => state.auth,
  );

  const fetchCurrentUser = () => dispatch(fetchCurrentUserThunk());

  return {
    user,
    isAuthenticated,
    loading,
    fetchCurrentUser,
  };
};