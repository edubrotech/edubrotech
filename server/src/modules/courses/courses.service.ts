import { Injectable, NotFoundException, ForbiddenException, Inject } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';
import { Course } from './entities/course.entity.js';
import { CreateCourseDto } from './dto/create-course.dto.js';
import { UpdateCourseDto } from './dto/update-course.dto.js';
import { Role } from '../../common/enums/role.enum.js';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private readonly courseRepository: MongoRepository<Course>,
    @Inject(CACHE_MANAGER)
    private readonly cacheManager: Cache,
  ) {}

  async create(createCourseDto: CreateCourseDto, instructorId: string): Promise<Course> {
    const course = this.courseRepository.create({
      title: createCourseDto.title,
      description: createCourseDto.description,
      price: createCourseDto.price,
      tags: createCourseDto.tags || [],
      instructorId,
      isPublished: true,
    });

    const saved = await this.courseRepository.save(course);
    // Invalidate list cache
    await this.cacheManager.del('courses_list');
    return saved;
  }

  async findAll(): Promise<Course[]> {
    // Check custom cache key first
    const cached = await this.cacheManager.get<Course[]>('courses_list');
    if (cached) {
      return cached;
    }

    const courses = await this.courseRepository.find({
      where: { isPublished: true },
      order: { createdAt: 'DESC' },
    });

    // Cache list for 5 minutes (300,000 ms)
    await this.cacheManager.set('courses_list', courses, 300000);
    return courses;
  }

  async findOne(id: string): Promise<Course> {
    const cacheKey = `course_${id}`;
    const cached = await this.cacheManager.get<Course>(cacheKey);
    if (cached) {
      return cached;
    }

    let objectId: ObjectId;
    try {
      objectId = new ObjectId(id);
    } catch {
      throw new NotFoundException('Invalid course ID');
    }

    const course = await this.courseRepository.findOneBy({ _id: objectId });
    if (!course) {
      throw new NotFoundException(`Course #${id} not found`);
    }

    await this.cacheManager.set(cacheKey, course, 300000);
    return course;
  }

  async update(id: string, updateCourseDto: UpdateCourseDto, user: { userId: string; roles: Role[] }): Promise<Course> {
    const course = await this.findOne(id);

    // Only creator instructor or admin can update
    const isAdmin = user.roles.includes(Role.ADMIN);
    const isOwner = course.instructorId === user.userId;
    if (!isAdmin && !isOwner) {
      throw new ForbiddenException('You are not authorized to update this course');
    }

    Object.assign(course, updateCourseDto);
    const updated = await this.courseRepository.save(course);

    // Invalidate both item and list cache
    await this.cacheManager.del(`course_${id}`);
    await this.cacheManager.del('courses_list');

    return updated;
  }

  async remove(id: string, user: { userId: string; roles: Role[] }): Promise<{ message: string }> {
    const course = await this.findOne(id);

    const isAdmin = user.roles.includes(Role.ADMIN);
    const isOwner = course.instructorId === user.userId;
    if (!isAdmin && !isOwner) {
      throw new ForbiddenException('You are not authorized to delete this course');
    }

    await this.courseRepository.remove(course);

    // Invalidate cache
    await this.cacheManager.del(`course_${id}`);
    await this.cacheManager.del('courses_list');

    return { message: `Course #${id} deleted successfully` };
  }
}
