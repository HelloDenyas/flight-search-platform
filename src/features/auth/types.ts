import type { User } from "@/types";

export type AuthSession = {
  user: User | null;
  isAuthenticated: boolean;
};
