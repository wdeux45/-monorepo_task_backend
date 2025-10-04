import { DataSource } from 'typeorm';
import { User } from '../user/entities/user.entity';
import * as bcrypt from 'bcrypt';

export class InitialUserSeed1700000000001 {
  async up(dataSource: DataSource): Promise<void> {
    const userRepository = dataSource.getRepository(User);

    // Check if users already exist
    const existingUsers = await userRepository.count();
    if (existingUsers > 0) {
      console.log('Users already seeded');
      return;
    }

    // Seed users
    const users = [
      { email: 'admin@example.com', password: 'admin123' },
      { email: 'user1@example.com', password: 'password1' },
      { email: 'user2@example.com', password: 'password2' },
    ];

    for (const userData of users) {
      const hashedPassword = await bcrypt.hash(userData.password, 10);
      const user = userRepository.create({
        email: userData.email,
        password_hash: hashedPassword,
      });
      await userRepository.save(user);
    }

    console.log('Users seeded successfully');
  }
}