import { describe, it, expect, vi, beforeEach } from 'vitest';
import { CoursesService } from '../src/modules/courses/courses.service.js';
import { ObjectId } from 'mongodb';

describe('CoursesService (Repository & Cache)', () => {
  let service: CoursesService;
  let mockRepo: any;
  let mockCache: any;

  beforeEach(() => {
    mockRepo = {
      create: vi.fn((dto) => ({ ...dto, _id: new ObjectId() })),
      save: vi.fn(async (entity) => entity),
      find: vi.fn(async () => []),
      findOneBy: vi.fn(async () => null),
      remove: vi.fn(async (entity) => entity),
    };

    mockCache = {
      get: vi.fn(async () => null),
      set: vi.fn(async () => undefined),
      del: vi.fn(async () => undefined),
    };

    service = new CoursesService(mockRepo, mockCache);
  });

  it('should invalidate cache when creating a course', async () => {
    const dto = { title: 'NestJS Masterclass', description: 'Deep dive', price: 99 };
    const result = await service.create(dto, 'instructor-123');

    expect(mockRepo.create).toHaveBeenCalled();
    expect(mockRepo.save).toHaveBeenCalled();
    expect(mockCache.del).toHaveBeenCalledWith('courses_list');
    expect(result.title).toBe('NestJS Masterclass');
  });

  it('should return cached courses if available', async () => {
    const cachedCourses = [{ title: 'Cached Course', price: 49 }];
    mockCache.get.mockResolvedValueOnce(cachedCourses);

    const result = await service.findAll();
    expect(mockCache.get).toHaveBeenCalledWith('courses_list');
    expect(mockRepo.find).not.toHaveBeenCalled();
    expect(result).toEqual(cachedCourses);
  });

  it('should fetch from repository and cache results if not in cache', async () => {
    const dbCourses = [{ title: 'DB Course', price: 49 }];
    mockRepo.find.mockResolvedValueOnce(dbCourses);

    const result = await service.findAll();
    expect(mockCache.get).toHaveBeenCalledWith('courses_list');
    expect(mockRepo.find).toHaveBeenCalled();
    expect(mockCache.set).toHaveBeenCalledWith('courses_list', dbCourses, 300000);
    expect(result).toEqual(dbCourses);
  });
});
