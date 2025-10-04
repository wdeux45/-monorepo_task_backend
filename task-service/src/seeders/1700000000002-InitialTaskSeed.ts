import { DataSource } from 'typeorm';
import { Task } from '../task/entities/task.entity';

export class InitialTaskSeed1700000000002 {
  async up(dataSource: DataSource): Promise<void> {
    const taskRepository = dataSource.getRepository(Task);

    // Check if tasks already exist
    const existingTasks = await taskRepository.count();
    if (existingTasks > 0) {
      console.log('Tasks already seeded');
      return;
    }

    // Seed tasks (assuming user_ids 1,2,3 exist)
    const tasks = [
      { user_id: 1, title: 'Complete project setup', description: 'Set up the initial project structure', status: 'completed' },
      { user_id: 1, title: 'Write documentation', description: 'Document the API endpoints', status: 'in_progress' },
      { user_id: 2, title: 'Review code', description: 'Review pull requests', status: 'pending' },
      { user_id: 3, title: 'Test application', description: 'Run unit and integration tests', status: 'pending' },
    ];

    for (const taskData of tasks) {
      const task = taskRepository.create(taskData);
      await taskRepository.save(task);
    }

    console.log('Tasks seeded successfully');
  }
}