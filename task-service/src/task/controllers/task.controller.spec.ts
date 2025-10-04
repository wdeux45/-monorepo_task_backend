import { Test, TestingModule } from '@nestjs/testing';
import { TaskController } from './task.controller';
import { TaskService } from '../services/task.service';
import { CreateTaskDto } from '../dto/create-task.dto';
import { UpdateTaskDto } from '../dto/update-task.dto';

describe('TaskController', () => {
  let controller: TaskController;
  let taskService: jest.Mocked<TaskService>;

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
    const mockTaskService = {
      create: jest.fn(),
      findAllByUser: jest.fn(),
      findOne: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [TaskController],
      providers: [
        {
          provide: TaskService,
          useValue: mockTaskService,
        },
      ],
    }).compile();

    controller = module.get<TaskController>(TaskController);
    taskService = module.get(TaskService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return all tasks for authenticated user', async () => {
      // Arrange
      const mockRequest = {
        user: { userId: 1 },
      };

      taskService.findAllByUser.mockResolvedValue(mockTasks as any);

      // Act
      const result = await controller.findAll(mockRequest);

      // Assert
      expect(result).toEqual(mockTasks);
      expect(taskService.findAllByUser).toHaveBeenCalledWith(1);
    });
  });

  describe('create', () => {
    it('should create a new task', async () => {
      // Arrange
      const createTaskDto: CreateTaskDto = {
        title: 'New Task',
        description: 'New Description',
        status: 'pending',
      };

      const mockRequest = {
        user: { userId: 1 },
      };

      taskService.create.mockResolvedValue(mockTask as any);

      // Act
      const result = await controller.create(createTaskDto, mockRequest);

      // Assert
      expect(result).toEqual(mockTask);
      expect(taskService.create).toHaveBeenCalledWith(createTaskDto, 1);
    });
  });

  describe('update', () => {
    it('should update a task', async () => {
      // Arrange
      const taskId = '1';
      const updateTaskDto: UpdateTaskDto = {
        title: 'Updated Task',
        status: 'completed',
      };

      const mockRequest = {
        user: { userId: 1 },
      };

      const updatedTask = { ...mockTask, ...updateTaskDto };
      taskService.update.mockResolvedValue(updatedTask as any);

      // Act
      const result = await controller.update(taskId, updateTaskDto, mockRequest);

      // Assert
      expect(result).toEqual(updatedTask);
      expect(taskService.update).toHaveBeenCalledWith(1, updateTaskDto, 1);
    });
  });

  describe('remove', () => {
    it('should remove a task', async () => {
      // Arrange
      const taskId = '1';
      const mockRequest = {
        user: { userId: 1 },
      };

      taskService.remove.mockResolvedValue(undefined);

      // Act
      const result = await controller.remove(taskId, mockRequest);

      // Assert
      expect(result).toBeUndefined();
      expect(taskService.remove).toHaveBeenCalledWith(1, 1);
    });
  });
});