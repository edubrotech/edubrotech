import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Role, Permission, RolePermissions } from '../enums/role.enum.js';
import { ROLES_KEY } from '../decorators/roles.decorator.js';
import { PERMISSIONS_KEY } from '../decorators/permissions.decorator.js';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    const requiredPermissions = this.reflector.getAllAndOverride<Permission[]>(PERMISSIONS_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles && !requiredPermissions) {
      return true;
    }

    const { user } = context.switchToHttp().getRequest();
    if (!user || !user.roles) {
      throw new ForbiddenException('User context or roles not found');
    }

    // Role check
    if (requiredRoles && requiredRoles.length > 0) {
      const hasRole = user.roles.some((role: Role) => requiredRoles.includes(role));
      if (!hasRole) {
        throw new ForbiddenException(`Requires one of roles: ${requiredRoles.join(', ')}`);
      }
    }

    // Permission check
    if (requiredPermissions && requiredPermissions.length > 0) {
      const userPermissions = new Set<Permission>();
      for (const role of user.roles as Role[]) {
        const perms = RolePermissions[role] || [];
        perms.forEach((p) => userPermissions.add(p));
      }

      const hasAllPermissions = requiredPermissions.every((perm) => userPermissions.has(perm));
      if (!hasAllPermissions) {
        throw new ForbiddenException(`Requires permissions: ${requiredPermissions.join(', ')}`);
      }
    }

    return true;
  }
}
