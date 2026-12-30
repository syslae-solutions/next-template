import { Permission } from "@/domains/auth/enums";
import { getRoles } from "@/domains/roles/client";
import { queryKeys } from "@/lib/tanstack-query/keys";
import { hasPermission } from "@/utils/permissions";
import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";

export function useRoleOptions() {
  const { data: session } = useSession();
  const permissions = session?.user.permissions ?? [];
  const enabled =
    hasPermission(permissions, Permission.assignRole) &&
    hasPermission(permissions, Permission.viewRoles);
  const {
    data: roles = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: queryKeys.roles.list(),
    queryFn: getRoles,
    enabled,
  });

  return {
    enabled,
    isLoading,
    isError,
    roleOptions: [
      { id: "none", name: "Sem cargo" },
      ...roles.filter((role) =>
        role.permissions.every((p) => hasPermission(permissions, p))
      ),
    ],
  };
}
