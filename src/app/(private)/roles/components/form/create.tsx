"use client";

import { Button } from "@/components/ui/button";
import { createRole } from "@/domains/roles/actions";
import type { CreateRole, Role } from "@/domains/roles/types";
import { useServerAction } from "@/hooks/use-server-action";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { completePermissions } from "@/utils/permissions";
import { useForm } from "react-hook-form";
import { RoleFields } from "./fields";

interface CreateRoleFormProps {
  onSuccess?: () => void;
}

export function CreateRoleForm({ onSuccess }: CreateRoleFormProps) {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<CreateRole>({
    defaultValues: {
      name: "",
      permissions: [],
    },
  });

  const { mutateAsync, isPending } = useServerAction<Role, CreateRole>({
    mutationFn: (body) => createRole(body),
    successMessage: "Cargo cadastrado com sucesso.",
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
        disabled={isPending || isSubmitting}
      >
        Cadastrar cargo
      </Button>
    </form>
  );
}
