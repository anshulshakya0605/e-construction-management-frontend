import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../../store";

import {
  registerClientThunk,
  registerEmployeeThunk,
} from "../redux/auth.slice";

export const useRegister = () => {
  const dispatch = useDispatch<AppDispatch>();

  return {
    registerClient: (payload: {
      name: string;
      email: string;
      password: string;
    }) => dispatch(registerClientThunk(payload)),

    registerEmployee: (payload: {
      name: string;
      email: string;
      password: string;
    }) => dispatch(registerEmployeeThunk(payload)),
  };
};