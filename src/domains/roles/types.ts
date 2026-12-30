import type { Permission } from "@/domains/auth/enums";

export interface Role {
  id: string;
  name: string;
  permissions: Permission[];
}

export interface CreateRole {
  name: string;
  permissions: Permission[];
}

export interface UpdateRole {
  name: string;
  permissions: Permission[];
}
