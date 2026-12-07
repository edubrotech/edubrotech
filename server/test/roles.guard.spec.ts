import { describe, it, expect, vi, beforeEach } from 'vitest';
import { Reflector } from '@nestjs/core';
import { ExecutionContext, ForbiddenException } from '@nestjs/common';
import { RolesGuard } from '../src/common/guards/roles.guard.js';
import { Role, Permission } from '../src/common/enums/role.enum.js';

describe('RolesGuard (ACL)', () => {
  let guard: RolesGuard;
  let reflector: Reflector;

  beforeEach(() => {
    reflector = new Reflector();
    guard = new RolesGuard(reflector);
  });

  function createMockContext(user?: any): ExecutionContext {
    return {
      getHandler: vi.fn(),
      getClass: vi.fn(),
      switchToHttp: () => ({
        getRequest: () => ({ user }),
      }),
    } as unknown as ExecutionContext;
  }

  it('should allow access if no roles or permissions are required', () => {
    vi.spyOn(reflector, 'getAllAndOverride').mockReturnValue(undefined);

    const context = createMockContext({ roles: [Role.STUDENT] });
    expect(guard.canActivate(context)).toBe(true);
  });

  it('should throw ForbiddenException if user has no role defined', () => {
    vi.spyOn(reflector, 'getAllAndOverride').mockImplementation((key) => {
      if (key === 'roles') return [Role.ADMIN];
      return undefined;
    });

    const context = createMockContext(undefined);
    expect(() => guard.canActivate(context)).toThrow(ForbiddenException);
  });

  it('should allow user having the matching role', () => {
    vi.spyOn(reflector, 'getAllAndOverride').mockImplementation((key) => {
      if (key === 'roles') return [Role.ADMIN, Role.INSTRUCTOR];
      return undefined;
    });

    const context = createMockContext({ roles: [Role.ADMIN] });
    expect(guard.canActivate(context)).toBe(true);
  });

  it('should deny user lacking required role', () => {
    vi.spyOn(reflector, 'getAllAndOverride').mockImplementation((key) => {
      if (key === 'roles') return [Role.ADMIN];
      return undefined;
    });

    const context = createMockContext({ roles: [Role.STUDENT] });
    expect(() => guard.canActivate(context)).toThrow(ForbiddenException);
  });

  it('should enforce role-based permissions correctly', () => {
    vi.spyOn(reflector, 'getAllAndOverride').mockImplementation((key) => {
      if (key === 'permissions') return [Permission.CREATE_COURSE];
      return undefined;
    });

    // Student does NOT have Permission.CREATE_COURSE
    const studentContext = createMockContext({ roles: [Role.STUDENT] });
    expect(() => guard.canActivate(studentContext)).toThrow(ForbiddenException);

    // Instructor DOES have Permission.CREATE_COURSE
    const instructorContext = createMockContext({ roles: [Role.INSTRUCTOR] });
    expect(guard.canActivate(instructorContext)).toBe(true);
  });
});
