"use client";

import { ActionDelete } from "@/components/action-delete";
import { CanClient } from "@/components/can/client";
import { FormSheet } from "@/components/form/containers/form-sheet";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/ui/data-table";
import { Permission } from "@/domains/auth/enums";
import { deleteRole } from "@/domains/roles/actions";
import { getRoles } from "@/domains/roles/client";
import type { Role } from "@/domains/roles/types";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { useQuery } from "@tanstack/react-query";
import { CreateRoleForm } from "../form/create";
import { UpdateRoleForm } from "../form/update";

export function RolesTable() {
  const {
    data: roles = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: queryKeys.roles.list(),
    queryFn: getRoles,
  });

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <div>
          <CardTitle className="text-2xl">Cargos</CardTitle>
          <p className="text-muted-foreground mt-1 text-sm">
            Defina os cargos e as permissões de acesso do tenant atual.
          </p>
        </div>

        <CanClient permission={Permission.createRole}>
          <FormSheet
            title="Cadastrar cargo"
            description="Defina o nome e as permissões do cargo."
            buttonText="Novo cargo"
            className="w-full gap-6 overflow-y-auto px-6 pb-6 sm:max-w-4xl data-[side=right]:sm:max-w-4xl"
            formComponent={CreateRoleForm}
            formProps={{}}
          />
        </CanClient>
      </CardHeader>

      <CardContent>
        {isError ? (
          <Alert variant="destructive" className="mb-4">
            <AlertDescription>
              Não foi possível carregar os cargos. Tente novamente.
            </AlertDescription>
          </Alert>
        ) : (
          <DataTable<Role>
            data={roles}
            loading={isLoading}
            getRowKey={(role) => role.id}
            columns={[
              { key: "name", header: "Nome", primary: true },
              {
                key: "permissions",
                header: "Permissões",
                render: (_, row) => row.permissions.length,
              },
            ]}
            emptyMessage="Nenhum cargo cadastrado."
            actions={(role) => (
              <>
                <CanClient permission={Permission.updateRole}>
                  <FormSheet
                    isEdit
                    title="Editar cargo"
                    description="Defina o nome e as permissões do cargo."
                    className="w-full gap-6 overflow-y-auto px-6 pb-6 sm:max-w-4xl data-[side=right]:sm:max-w-4xl"
                    formComponent={UpdateRoleForm}
                    formProps={{ role }}
                  />
                </CanClient>
                <CanClient permission={Permission.deleteRole}>
                  <ActionDelete
                    name={role.name}
                    onDelete={() => deleteRole(role.id)}
                    invalidateQueries={[queryKeys.roles.all]}
                  />
                </CanClient>
              </>
            )}
          />
        )}
      </CardContent>
    </Card>
  );
}
