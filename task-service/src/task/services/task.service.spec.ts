import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { TaskService } from './task.service';
import { Task } from '../entities/task.entity';
import { CreateTaskDto } from '../dto/create-task.dto';
import { UpdateTaskDto } from '../dto/update-task.dto';

describe('TaskService', () => {
  let service: TaskService;
  let repository: jest.Mocked<Repository<Task>>;

  const mockTask = {
    id: 1,
    title: 'Test Task',
    description: 'Test Description',
    status: 'pending',
    user_id: 1,
    created_at: new Date(),
    updated_at: new Date(),
  };

  const mockTasks = [mockTask];

  beforeEach(async () => {
    const mockRepository = {
      find: jest.fn(),
      findOne: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
      delete: jest.fn(),
      findOneBy: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TaskService,
        {
          provide: getRepositoryToken(Task),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<TaskService>(TaskService);
    repository = module.get(getRepositoryToken(Task));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a new task', async () => {
      // Arrange
      const createTaskDto: CreateTaskDto = {
        title: 'New Task',
        description: 'New Description',
        status: 'pending',
      };
      const userId = 1;

      repository.create.mockReturnValue(mockTask as Task);
      repository.save.mockResolvedValue(mockTask as Task);

      // Act
      const result = await service.create(createTaskDto, userId);

      // Assert
      expect(result).toEqual(mockTask);
      expect(repository.create).toHaveBeenCalledWith({
        ...createTaskDto,
        user_id: userId,
      });
      expect(repository.save).toHaveBeenCalledWith(mockTask);
    });
  });

  describe('findAllByUser', () => {
    it('should return all tasks for a user', async () => {
      // Arrange
      const userId = 1;
      repository.find.mockResolvedValue(mockTasks as Task[]);

      // Act
      const result = await service.findAllByUser(userId);

      // Assert
      expect(result).toEqual(mockTasks);
      expect(repository.find).toHaveBeenCalledWith({
        where: { user_id: userId },
      });
    });

    it('should return empty array when user has no tasks', async () => {
      // Arrange
      const userId = 1;
      repository.find.mockResolvedValue([]);

      // Act
      const result = await service.findAllByUser(userId);

      // Assert
      expect(result).toEqual([]);
      expect(repository.find).toHaveBeenCalledWith({
        where: { user_id: userId },
      });
    });
  });

  describe('update', () => {
    it('should update a task and return updated task', async () => {
      // Arrange
      const taskId = 1;
      const userId = 1;
      const updateTaskDto: UpdateTaskDto = {
        title: 'Updated Task',
        status: 'completed',
      };

      const updatedTask = { ...mockTask, ...updateTaskDto };

      // Mock update method to return affected rows
      repository.update = jest.fn().mockResolvedValue({ affected: 1 });
      repository.findOne.mockResolvedValue(updatedTask as Task);

      // Act
      const result = await service.update(taskId, updateTaskDto, userId);

      // Assert
      expect(result).toEqual(updatedTask);
      expect(repository.update).toHaveBeenCalledWith(
        { id: taskId, user_id: userId },
        updateTaskDto,
      );
      expect(repository.findOne).toHaveBeenCalledWith({
        where: { id: taskId, user_id: userId },
      });
    });

    it('should return null when no task is found after update', async () => {
      // Arrange
      const taskId = 999;
      const userId = 1;
      const updateTaskDto: UpdateTaskDto = {
        title: 'Updated Task',
      };

      repository.update = jest.fn().mockResolvedValue({ affected: 0 });
      repository.findOne.mockResolvedValue(null);

      // Act
      const result = await service.update(taskId, updateTaskDto, userId);

      // Assert
      expect(result).toBeNull();
      expect(repository.update).toHaveBeenCalledWith(
        { id: taskId, user_id: userId },
        updateTaskDto,
      );
    });
  });

  describe('remove', () => {
    it('should remove a task', async () => {
      // Arrange
      const taskId = 1;
      const userId = 1;

      repository.delete.mockResolvedValue({ affected: 1 } as any);

      // Act
      await service.remove(taskId, userId);

      // Assert
      expect(repository.delete).toHaveBeenCalledWith({
        id: taskId,
        user_id: userId,
      });
    });

    it('should handle deletion of non-existent task', async () => {
      // Arrange
      const taskId = 999;
      const userId = 1;

      repository.delete.mockResolvedValue({ affected: 0 } as any);

      // Act & Assert
      await expect(service.remove(taskId, userId)).resolves.toBeUndefined();
      expect(repository.delete).toHaveBeenCalledWith({
        id: taskId,
        user_id: userId,
      });
    });
  });
});