import type { Permission } from "@/domains/auth/enums";

export function isModuleFullySelected(
  selected: Permission[],
  modulePermissions: Permission[]
): boolean {
  return (
    modulePermissions.length > 0 &&
    modulePermissions.every((permission) => selected.includes(permission))
  );
}

export function toggleModulePermissions(
  selected: Permission[],
  modulePermissions: Permission[],
  checked: boolean
): Permission[] {
  if (checked) {
    return Array.from(new Set([...selected, ...modulePermissions]));
  }

  return selected.filter(
    (permission) => !modulePermissions.includes(permission)
  );
}

export function toggleModulePermission(
  selected: Permission[],
  modulePermissions: Permission[],
  permission: Permission,
  checked: boolean
): Permission[] {
  if (checked) {
    const viewPermission = modulePermissions[0];
    return Array.from(
      new Set([
        ...selected,
        ...(viewPermission ? [viewPermission] : []),
        permission,
      ])
    );
  }

  if (permission === modulePermissions[0]) {
    return selected.filter((item) => !modulePermissions.includes(item));
  }

  return selected.filter((item) => item !== permission);
}
