import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { usersRepo } from "../../repositories";
import { newId, nowIso } from "../../utils/ids";
import { AppError } from "../../utils/appError";
import { env } from "../../config/env";
import { auditLog } from "../audit/auditService";
import { Role, User } from "../../types";

const PUBLIC_SIGNUP_ROLES: Role[] = ["citizen", "volunteer"];

export interface RegisterInput {
  email: string;
  password: string;
  displayName: string;
  role?: Role;
  language?: "en-IN" | "ml-IN";
}

export interface LoginInput {
  email: string;
  password: string;
}

function toPublicUser(user: User) {
  const { passwordHash, ...publicUser } = user;
  return publicUser;
}

function issueToken(user: User) {
  return jwt.sign({ sub: user.id, role: user.role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  } as jwt.SignOptions);
}

export async function register(input: RegisterInput) {
  const existing = usersRepo.findWhere((u) => u.email.toLowerCase() === input.email.toLowerCase());
  if (existing.length > 0) {
    throw AppError.conflict("An account with this email already exists.");
  }

  const role: Role = input.role && PUBLIC_SIGNUP_ROLES.includes(input.role) ? input.role : "citizen";
  const passwordHash = await bcrypt.hash(input.password, 10);

  const user: User = {
    id: newId("user"),
    email: input.email.toLowerCase(),
    passwordHash,
    displayName: input.displayName,
    role,
    language: input.language ?? "en-IN",
    status: "active",
    createdAt: nowIso(),
    updatedAt: nowIso(),
  };

  usersRepo.insert(user);
  auditLog(user.id, "user.registered", "user", user.id);

  return { user: toPublicUser(user), token: issueToken(user) };
}

export async function login(input: LoginInput) {
  const user = usersRepo.findWhere((u) => u.email.toLowerCase() === input.email.toLowerCase())[0];
  if (!user) throw AppError.unauthorized("Invalid email or password.");

  const valid = await bcrypt.compare(input.password, user.passwordHash);
  if (!valid) throw AppError.unauthorized("Invalid email or password.");

  if (user.status === "suspended") {
    throw AppError.forbidden("This account has been suspended. Contact support.");
  }

  auditLog(user.id, "user.login", "user", user.id);
  return { user: toPublicUser(user), token: issueToken(user) };
}

export function getPublicUser(userId: string) {
  const user = usersRepo.findById(userId);
  if (!user) throw AppError.notFound("User not found.");
  return toPublicUser(user);
}
