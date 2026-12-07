import { describe, it, expect } from 'vitest';
import { validate } from 'class-validator';
import { RegisterDto } from '../src/modules/auth/dto/register.dto.js';
import { CreateCourseDto } from '../src/modules/courses/dto/create-course.dto.js';
import * as bcrypt from 'bcrypt';

describe('Security Testing', () => {
  describe('Input Validation & Injection Prevention', () => {
    it('should reject invalid or malicious email inputs in RegisterDto', async () => {
      const dto = new RegisterDto();
      dto.email = 'not-an-email<script>alert(1)</script>';
      dto.password = 'validPass123';
      dto.name = 'John Doe';

      const errors = await validate(dto);
      expect(errors.length).toBeGreaterThan(0);
      expect(errors.some((e) => e.property === 'email')).toBe(true);
    });

    it('should reject weak passwords under 6 characters', async () => {
      const dto = new RegisterDto();
      dto.email = 'john@example.com';
      dto.password = '123';
      dto.name = 'John Doe';

      const errors = await validate(dto);
      expect(errors.some((e) => e.property === 'password')).toBe(true);
    });

    it('should reject invalid role injection in RegisterDto', async () => {
      const dto = new RegisterDto();
      dto.email = 'admin@example.com';
      dto.password = 'securePass123';
      dto.name = 'Hacker';
      dto.roles = ['SUPER_ROOT_UNAUTHORIZED' as any];

      const errors = await validate(dto);
      expect(errors.some((e) => e.property === 'roles')).toBe(true);
    });

    it('should reject negative price inputs in CreateCourseDto', async () => {
      const dto = new CreateCourseDto();
      dto.title = 'Course';
      dto.description = 'Desc';
      dto.price = -10;

      const errors = await validate(dto);
      expect(errors.some((e) => e.property === 'price')).toBe(true);
    });
  });

  describe('Cryptographic & Password Security', () => {
    it('should properly hash passwords with bcrypt and prevent plaintext comparison', async () => {
      const plainPassword = 'mySecretPassword123!';
      const saltRounds = 10;
      const hash = await bcrypt.hash(plainPassword, saltRounds);

      expect(hash).not.toBe(plainPassword);
      expect(hash.startsWith('$2b$10$')).toBe(true);

      const isMatch = await bcrypt.compare(plainPassword, hash);
      expect(isMatch).toBe(true);

      const isWrongMatch = await bcrypt.compare('wrongPassword', hash);
      expect(isWrongMatch).toBe(false);
    });
  });
});
