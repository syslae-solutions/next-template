import type { Permission } from "./enums";
import { User } from "../users/types";

export interface Auth {
  token: string;
  user: User & { permissions: Permission[] };
}

export interface Credentials {
  email: string;
  password: string;
}
