import { useState } from "react";
import { changePasswordApi } from "../api/auth.api";

export const useChangePassword = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const changePassword = async (payload: {
    currentPassword: string;
    newPassword: string;
  }) => {
    setLoading(true);
    setError(null);

    try {
      await changePasswordApi(payload);
      return true;
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Unable to change password";

      setError(message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { changePassword, loading, error };
};