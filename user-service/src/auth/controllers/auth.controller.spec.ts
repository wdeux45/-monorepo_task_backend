import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from '../services/auth.service';
import { UserService } from '../../user/services/user.service';
import { ValidationPipe } from '@nestjs/common';
import { RegisterDto } from '../dto/register.dto';
import { LoginDto } from '../dto/login.dto';

describe('AuthController', () => {
  let controller: AuthController;
  let authService: jest.Mocked<AuthService>;
  let userService: jest.Mocked<UserService>;

  const mockUser = {
    id: 1,
    email: 'test@example.com',
    created_at: new Date(),
    updated_at: new Date(),
  };

  beforeEach(async () => {
    const mockAuthService = {
      login: jest.fn(),
      validateUser: jest.fn(),
    };

    const mockUserService = {
      create: jest.fn(),
      findByEmail: jest.fn(),
      findById: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
        {
          provide: UserService,
          useValue: mockUserService,
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    authService = module.get(AuthService);
    userService = module.get(UserService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('register', () => {
    it('should register a new user', async () => {
      // Arrange
      const registerDto: RegisterDto = {
        email: 'test@example.com',
        password: 'password123',
      };

      userService.create.mockResolvedValue(mockUser as any);

      // Act
      const result = await controller.register(registerDto);

      // Assert
      expect(result).toEqual({
        user_id: 1,
        message: 'User registered successfully',
      });
      expect(userService.create).toHaveBeenCalledWith('test@example.com', 'password123');
    });
  });

  describe('login', () => {
    it('should login a user and return access token', async () => {
      // Arrange
      const loginDto: LoginDto = {
        email: 'test@example.com',
        password: 'password123',
      };

      const mockRequest = {
        user: mockUser,
      };

      const mockLoginResponse = {
        access_token: 'mock.jwt.token',
      };

      authService.login.mockResolvedValue(mockLoginResponse);

      // Act
      const result = await controller.login(mockRequest, loginDto);

      // Assert
      expect(result).toEqual(mockLoginResponse);
      expect(authService.login).toHaveBeenCalledWith(mockUser);
    });
  });
});