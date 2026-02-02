import { Permission, rolePermissions } from "./permission";
import { AuthUser } from "./authcontext";

/**
 * Check whether a user has a given permission
 */
export function hasPermission(
  user: AuthUser | null,
  permission?: Permission
): boolean {
  if (!permission) return true;      // no permission required
  if (!user) return false;

  return user.roles.some((role) =>
    rolePermissions[role]?.includes(permission)
  );
}
