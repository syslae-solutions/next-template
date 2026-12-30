import { Permission } from "@/domains/auth/enums";

export const permissionsModules = [
  {
    name: "users",
    label: "Usuários",
    permissions: [
      { value: Permission.viewUsers, label: "Visualizar" },
      { value: Permission.createUser, label: "Criar" },
      { value: Permission.updateUser, label: "Editar" },
      { value: Permission.deleteUser, label: "Excluir" },
      { value: Permission.assignRole, label: "Atribuir cargos" },
    ],
  },
  {
    name: "roles",
    label: "Cargos",
    permissions: [
      { value: Permission.viewRoles, label: "Visualizar" },
      { value: Permission.createRole, label: "Criar" },
      { value: Permission.updateRole, label: "Editar" },
      { value: Permission.deleteRole, label: "Excluir" },
    ],
  },
];

export function completePermissions(selected: Permission[]) {
  const permissions = new Set(selected);
  if (permissions.has(Permission.assignRole))
    permissions.add(Permission.viewRoles);
  for (const group of permissionsModules) {
    if (group.permissions.some((item) => permissions.has(item.value)))
      permissions.add(group.permissions[0].value);
  }
  return [...permissions];
}

export const routePermissionsMap = {
  "/users": {
    view: Permission.viewUsers,
    create: Permission.createUser,
    update: Permission.updateUser,
    delete: Permission.deleteUser,
  },
  "/roles": {
    view: Permission.viewRoles,
    create: Permission.createRole,
    update: Permission.updateRole,
    delete: Permission.deleteRole,
  },
};

export function getRoutePermission(pathname: string): Permission[] | null {
  for (const [basePath, permissions] of Object.entries(routePermissionsMap)) {
    if (pathname === basePath) return [permissions.view];
    if (pathname === `${basePath}/create`) return [permissions.create];
    if (pathname.endsWith("/update") && pathname.startsWith(`${basePath}/`)) {
      return [permissions.update];
    }
    if (pathname.startsWith(`${basePath}/`)) return [permissions.view];
  }

  return null;
}

export function hasPermission(
  userPermissions: Permission[] = [],
  permission: Permission
): boolean {
  return userPermissions.includes(permission);
}

export function getPermissionModules(userPermissions: Permission[]) {
  return permissionsModules
    .map((module) => ({
      ...module,
      permissions: module.permissions.filter((permission) =>
        userPermissions.includes(permission.value)
      ),
    }))
    .filter((module) => module.permissions.length > 0);
}
