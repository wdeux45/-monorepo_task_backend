import { IsEmail, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({
    description: 'User email address',
    example: 'user@example.com',
    type: 'string',
    format: 'email',
    required: true
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    description: 'User password',
    example: 'password123',
    type: 'string',
    minLength: 6,
    required: true
  })
  @IsString()
  @IsNotEmpty()
  password: string;
}