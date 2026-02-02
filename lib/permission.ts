// lib/permission.ts
import { UserRole } from "./authcontext";

/**
 * All permissions supported by the system
 */
export type Permission =
  | "VIEW_DASHBOARD"
  | "EDIT_PROFILE"

  // Claims
  | "ISSUE_CLAIM"
  | "VERIFY_CLAIM"
  | "APPROVE_CLAIM"

  // Finance
  | "VIEW_FINANCE"
  | "MANAGE_FINANCE"

  // Admin / HR
  | "MANAGE_USERS"
  | "VIEW_REPORTS"
  | "PUBLISH_CIRCULAR"
  | "MANAGE_TRAININGS";

/**
 * Role → Permission mapping
 */
export const rolePermissions: Record<UserRole, Permission[]> = {
  ADMIN: [
    "VIEW_DASHBOARD",
    "EDIT_PROFILE",

    "ISSUE_CLAIM",
    "VERIFY_CLAIM",
    "APPROVE_CLAIM",

    "VIEW_FINANCE",
    "MANAGE_FINANCE",

    "MANAGE_USERS",
    "VIEW_REPORTS",
    "PUBLISH_CIRCULAR",
    "MANAGE_TRAININGS",
  ],

  DDO: [
    "VIEW_DASHBOARD",
    "EDIT_PROFILE",

    "ISSUE_CLAIM",
    "VERIFY_CLAIM",

    "VIEW_FINANCE",
    "MANAGE_FINANCE",

    "VIEW_REPORTS",
  ],

  USER: [
    "VIEW_DASHBOARD",
    "EDIT_PROFILE",

    "ISSUE_CLAIM",
  ],
};
