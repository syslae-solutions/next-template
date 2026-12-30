"use client";

import { Button } from "@/components/ui/button";
import { updateRole } from "@/domains/roles/actions";
import type { Role, UpdateRole } from "@/domains/roles/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { completePermissions } from "@/utils/permissions";
import { useForm } from "react-hook-form";
import { RoleFields } from "./fields";

interface UpdateRoleFormProps {
  role: Role;
  onSuccess?: () => void;
}

export function UpdateRoleForm({ role, onSuccess }: UpdateRoleFormProps) {
  const {
    control,
    handleSubmit,
    formState: { isDirty, isSubmitting },
  } = useForm<UpdateRole>({
    defaultValues: {
      name: role.name,
      permissions: role.permissions,
    },
  });

  const { mutateAsync, isPending } = useServerAction<Role, UpdateRole>({
    mutationFn: (body) => updateRole(role.id, body),
    successMessage: "Cargo atualizado com sucesso.",
    invalidateQueries: [queryKeys.roles.all, queryKeys.users.all],
    onSuccess: () => onSuccess?.(),
  });

  return (
    <form
      onSubmit={handleSubmit(({ name, permissions }) =>
        mutateAsync({
          name: name.trim(),
          permissions: completePermissions(permissions),
        })
      )}
      className="flex flex-col gap-5 pb-4"
    >
      <RoleFields control={control} />

      <Button
        type="submit"
        className="mt-2 w-full"
        loading={isPending || isSubmitting}
        disabled={!isDirty || isPending || isSubmitting}
      >
        Salvar alterações
      </Button>
    </form>
  );
}
