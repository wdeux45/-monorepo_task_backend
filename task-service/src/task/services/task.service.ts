import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from '../entities/task.entity';
import { CreateTaskDto } from '../dto/create-task.dto';
import { UpdateTaskDto } from '../dto/update-task.dto';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ) {}

  async findAllByUser(userId: number): Promise<Task[]> {
    return this.taskRepository.find({ where: { user_id: userId } });
  }

  async findOne(id: number, userId: number): Promise<Task | null> {
    return this.taskRepository.findOne({ where: { id, user_id: userId } });
  }

  async create(taskData: Partial<Task>, userId: number): Promise<Task> {
    const task = this.taskRepository.create({ ...taskData, user_id: userId });
    return this.taskRepository.save(task);
  }

  async update(id: number, taskData: Partial<Task>, userId: number): Promise<Task | null> {
    await this.taskRepository.update({ id, user_id: userId }, taskData);
    return this.findOne(id, userId);
  }

  async remove(id: number, userId: number): Promise<void> {
    await this.taskRepository.delete({ id, user_id: userId });
  }
}