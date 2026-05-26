import { mockUsers } from "@/mocks/users/users.mock";
import type { User } from "@/types";

export type SessionAuthUser = User & {
  password: string;
};

export type LoginWithMockUser = (
  email: string,
  password: string,
  sessionUsers?: SessionAuthUser[],
) => Promise<User>;

export type RegisterMockUser = (
  name: string,
  email: string,
  password: string,
  sessionUsers?: SessionAuthUser[],
) => Promise<SessionAuthUser>;

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function findMockUserByEmail(email: string) {
  const normalizedEmail = normalizeEmail(email);

  return mockUsers.find(
    (user) => user.email.toLowerCase() === normalizedEmail,
  );
}

function findSessionUserByEmail(
  email: string,
  sessionUsers: SessionAuthUser[] = [],
) {
  const normalizedEmail = normalizeEmail(email);

  return sessionUsers.find(
    (user) => user.email.toLowerCase() === normalizedEmail,
  );
}

function toPublicUser(user: User): User {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}

export async function getCurrentUser(): Promise<User | null> {
  return null;
}

export const loginWithMockUser: LoginWithMockUser = async (
  email,
  password,
  sessionUsers = [],
) => {
  const mockUser = findMockUserByEmail(email);
  const sessionUser = findSessionUserByEmail(email, sessionUsers);

  // Mock rule: bundled mock users can log in with password "password".
  if (mockUser && password === "password") {
    return toPublicUser(mockUser);
  }

  if (sessionUser && sessionUser.password === password) {
    return toPublicUser(sessionUser);
  }

  throw new Error("Invalid email or password.");
};

export const registerMockUser: RegisterMockUser = async (
  name,
  email,
  password,
  sessionUsers = [],
) => {
  const normalizedEmail = normalizeEmail(email);
  const existingMockUser = findMockUserByEmail(normalizedEmail);
  const existingSessionUser = findSessionUserByEmail(
    normalizedEmail,
    sessionUsers,
  );

  if (existingMockUser || existingSessionUser) {
    throw new Error("An account with this email already exists.");
  }

  return {
    id: `session-user-${crypto.randomUUID()}`,
    name: name.trim(),
    email: normalizedEmail,
    password,
  };
};
