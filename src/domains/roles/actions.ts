"use server";

import { fetchServer } from "@/api/server";
import type { ApiResponse, ApiResponseError } from "@/api/types";
import type { CreateRole, Role, UpdateRole } from "./types";

export async function createRole(body: CreateRole) {
  try {
    return await fetchServer<ApiResponse<Role>>("/roles", {
      method: "POST",
      body,
    });
  } catch (error) {
    return error as ApiResponseError;
  }
}

export async function updateRole(id: string, body: UpdateRole) {
  try {
    return await fetchServer<ApiResponse<Role>>(`/roles/${id}`, {
      method: "PUT",
      body,
    });
  } catch (error) {
    return error as ApiResponseError;
  }
}

export async function deleteRole(id: string) {
  await fetchServer(`/roles/${id}`, { method: "DELETE" });
}
