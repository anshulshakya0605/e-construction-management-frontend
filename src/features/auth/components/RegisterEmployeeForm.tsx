import RegisterClientForm from "./RegisterClientForm";
import type { RegisterEmployeeFormValues } from "../schemas/auth.schema";

interface Props {
  onSubmit: (data: RegisterEmployeeFormValues) => void;
  loading?: boolean;
}

export default function RegisterEmployeeForm({
  onSubmit,
  loading,
}: Props) {
  return (
    <RegisterClientForm
      onSubmit={onSubmit}
      loading={loading}
    />
  );
}