"use client";

import { fetchClient } from "@/api/client";
import type { ApiResponse } from "@/api/types";
import type { Role } from "./types";

export async function getRoles() {
  const { data } = await fetchClient<ApiResponse<Role[]>>("/roles");
  return data;
}
