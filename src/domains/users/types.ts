import type { Permission } from "@/domains/auth/enums";

export interface User {
  id: string;
  tenantId: string;
  name: string;
  email: string;
  phone: string;
  roleId: string | null;
  role: { id: string; name: string; permissions: Permission[] } | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateUser {
  name: string;
  email: string;
  phone: string;
  password: string;
  roleId?: string | null;
}

export type UpdateUser = Partial<CreateUser>;
