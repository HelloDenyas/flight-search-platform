import { mockUsers } from "@/mocks/users/users.mock";
import type { User } from "@/types";

export type LoginWithMockUser = (
  email: string,
  password: string,
  sessionUsers?: User[],
) => Promise<User>;

export type RegisterMockUser = (
  name: string,
  email: string,
  password: string,
  sessionUsers?: User[],
) => Promise<User>;

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function findUserByEmail(email: string, sessionUsers: User[] = []) {
  const normalizedEmail = normalizeEmail(email);

  return [...mockUsers, ...sessionUsers].find(
    (user) => user.email.toLowerCase() === normalizedEmail,
  );
}

export async function getCurrentUser(): Promise<User | null> {
  return null;
}

export const loginWithMockUser: LoginWithMockUser = async (
  email,
  password,
  sessionUsers = [],
) => {
  const user = findUserByEmail(email, sessionUsers);

  // Mock rule: any known user can log in with password "password".
  if (!user || password !== "password") {
    throw new Error("Invalid email or password.");
  }

  return user;
};

export const registerMockUser: RegisterMockUser = async (
  name,
  email,
  _password,
  sessionUsers = [],
) => {
  const normalizedEmail = normalizeEmail(email);
  const existingUser = findUserByEmail(normalizedEmail, sessionUsers);

  if (existingUser) {
    throw new Error("An account with this email already exists.");
  }

  return {
    id: `session-user-${crypto.randomUUID()}`,
    name: name.trim(),
    email: normalizedEmail,
  };
};
