.PHONY: help up down build migrate seed test test-unit test-e2e test-cov test-watch lint clean

# Default target
help:
	@echo "Available commands:"
	@echo "  up         - Start all services with docker-compose"
	@echo "  down       - Stop all services"
	@echo "  build      - Build the services"
	@echo "  migrate    - Run database migrations for both services"
	@echo "  seed       - Run database seeders for both services"
	@echo "  test       - Run all tests for both services"
	@echo "  test-unit  - Run unit tests for both services"
	@echo "  test-e2e   - Run e2e tests for both services"
	@echo "  test-cov   - Run tests with coverage for both services"
	@echo "  test-watch - Run tests in watch mode for both services"
	@echo "  lint       - Run linting for both services"
	@echo "  clean      - Clean up containers and volumes"

# Start all services
up:
	docker-compose up -d

# Stop all services
down:
	docker-compose down

# Build services
build:
	docker-compose build

# Run migrations
migrate:
	docker-compose exec user-service npm run migration:run
	docker-compose exec task-service npm run migration:run

# Run seeders
seed:
	docker-compose exec user-service npm run seed
	docker-compose exec task-service npm run seed

# Run all tests
test:
	docker-compose exec user-service npm run test
	docker-compose exec task-service npm run test

# Run unit tests only
test-unit:
	docker-compose exec user-service npm run test -- --testPathPatterns="\.spec\.ts"
	docker-compose exec task-service npm run test -- --testPathPatterns="\.spec\.ts"

# Run e2e tests
test-e2e:
	docker-compose exec user-service npm run test:e2e
	docker-compose exec task-service npm run test:e2e

# Run tests with coverage
test-cov:
	docker-compose exec user-service npm run test:cov
	docker-compose exec task-service npm run test:cov

# Run tests in watch mode
test-watch:
	@echo "Choose service to watch:"
	@echo "1) user-service"
	@echo "2) task-service"
	@read -p "Enter choice (1-2): " choice; \
	case $$choice in \
		1) docker-compose exec user-service npm run test:watch ;; \
		2) docker-compose exec task-service npm run test:watch ;; \
		*) echo "Invalid choice" ;; \
	esac

# Run linting
lint:
	docker-compose exec user-service npm run lint
	docker-compose exec task-service npm run lint

# Clean up
clean:
	docker-compose down -v
	docker system prune -f