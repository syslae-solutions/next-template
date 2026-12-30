import { CanServer } from "@/components/can/server";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Permission } from "@/domains/auth/enums";
import { ShieldAlert } from "lucide-react";
import { RolesTable } from "./components/list/table";

export default function RolesPage() {
  return (
    <CanServer
      permission={Permission.viewRoles}
      fallback={
        <Alert variant="destructive">
          <ShieldAlert />
          <AlertTitle>Acesso negado</AlertTitle>
          <AlertDescription>
            Seu perfil não possui permissão para gerenciar cargos.
          </AlertDescription>
        </Alert>
      }
    >
      <RolesTable />
    </CanServer>
  );
}
