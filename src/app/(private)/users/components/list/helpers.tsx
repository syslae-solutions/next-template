import { Badge } from "@/components/ui/badge";
import { ColumnDef } from "@/components/ui/data-table";
import { User } from "@/domains/users/types";

export const columns: ColumnDef<User>[] = [
  { key: "name", header: "Nome", primary: true },
  { key: "email", header: "E-mail" },
  { key: "phone", header: "Telefone" },
  {
    key: "role",
    header: "Cargo",
    isStatus: true,
    render: (_, user) => (
      <Badge variant="secondary">{user.role?.name ?? "Sem cargo"}</Badge>
    ),
  },
];
