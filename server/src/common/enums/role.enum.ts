export enum Role {
  ADMIN = 'admin',
  INSTRUCTOR = 'instructor',
  STUDENT = 'student',
}

export enum Permission {
  CREATE_COURSE = 'create:course',
  READ_COURSE = 'read:course',
  UPDATE_COURSE = 'update:course',
  DELETE_COURSE = 'delete:course',
  MANAGE_USERS = 'manage:users',
}

export const RolePermissions: Record<Role, Permission[]> = {
  [Role.ADMIN]: [
    Permission.CREATE_COURSE,
    Permission.READ_COURSE,
    Permission.UPDATE_COURSE,
    Permission.DELETE_COURSE,
    Permission.MANAGE_USERS,
  ],
  [Role.INSTRUCTOR]: [
    Permission.CREATE_COURSE,
    Permission.READ_COURSE,
    Permission.UPDATE_COURSE,
  ],
  [Role.STUDENT]: [
    Permission.READ_COURSE,
  ],
};
