# Rails 8 API Application with PostgreSQL and Redis

A modern Rails 8 API application configured with PostgreSQL and Redis, fully containerized with Docker.

## Tech Stack

- **Rails**: 8.0
- **Ruby**: 3.3.0
- **Database**: PostgreSQL 16
- **Cache/Queue**: Redis 7
- **Containerization**: Docker & Docker Compose

## Prerequisites

- Docker
- Docker Compose

## Getting Started

### 1. Clone and Setup

```bash
cd /Users/tvbach/Documents/Freelancer/mumesoft/demo/api-app
```

### 2. Make scripts executable

```bash
chmod +x bin/docker-entrypoint.sh bin/setup bin/dev bin/rails bin/rake
```

### 3. Build and Start Services

```bash
docker-compose up --build
```

This will:
- Build the Rails application container
- Start PostgreSQL database
- Start Redis server
- Create and migrate the database
- Start the Rails server on port 3000

### 4. Access the Application

- **API**: http://localhost:3000
- **Health Check**: http://localhost:3000/up
- **PostgreSQL**: localhost:5432
- **Redis**: localhost:6379

## Docker Commands

### Start services
```bash
docker-compose up
```

### Start services in background
```bash
docker-compose up -d
```

### Stop services
```bash
docker-compose down
```

### View logs
```bash
docker-compose logs -f web
```

### Run Rails commands
```bash
# Run migrations
docker-compose exec web bundle exec rails db:migrate

# Open Rails console
docker-compose exec web bundle exec rails console

# Create a new migration
docker-compose exec web bundle exec rails generate migration AddFieldToModel

# Run tests
docker-compose exec web bundle exec rails test

# Check routes
docker-compose exec web bundle exec rails routes
```

### Access Rails console
```bash
docker-compose exec web bundle exec rails console
```

### Reset database
```bash
docker-compose exec web bundle exec rails db:reset
```

## Project Structure

```
.
├── app/
│   ├── channels/       # Action Cable channels
│   ├── controllers/    # API controllers
│   ├── jobs/          # Background jobs
│   ├── mailers/       # Email mailers
│   └── models/        # ActiveRecord models
├── bin/               # Executable scripts
├── config/            # Application configuration
│   ├── environments/  # Environment-specific configs
│   ├── initializers/  # Initialization scripts
│   ├── application.rb
│   ├── database.yml   # Database configuration
│   ├── cable.yml     # Action Cable / Redis config
│   └── routes.rb     # API routes
├── db/               # Database files
│   ├── migrate/      # Database migrations
│   └── seeds.rb      # Seed data
├── test/             # Test files
├── Dockerfile        # Docker image definition
├── docker-compose.yml # Docker services configuration
└── Gemfile           # Ruby dependencies
```

## Configuration

### Environment Variables

The following environment variables are configured in `docker-compose.yml`:

- `DATABASE_HOST`: PostgreSQL host (default: db)
- `DATABASE_PORT`: PostgreSQL port (default: 5432)
- `POSTGRES_USER`: Database user (default: postgres)
- `POSTGRES_PASSWORD`: Database password (default: password)
- `REDIS_URL`: Redis connection URL
- `RAILS_ENV`: Rails environment (development/test/production)

### Redis Configuration

Redis is configured in `config/cable.yml` for Action Cable and can be used for:
- Caching (configure in environment files)
- Background jobs (Active Job)
- Action Cable for WebSockets

### Database

PostgreSQL is configured in `config/database.yml` with separate databases for:
- Development: `api_app_development`
- Test: `api_app_test`
- Production: `api_app_production`

## Creating Your First API Endpoint

```bash
# Generate a new controller
docker-compose exec web bundle exec rails generate controller Api::V1::Posts

# Generate a model with migration
docker-compose exec web bundle exec rails generate model Post title:string content:text

# Run the migration
docker-compose exec web bundle exec rails db:migrate
```

## CORS Configuration

CORS is enabled via the `rack-cors` gem. Configure it in `config/initializers/cors.rb`:

```ruby
Rails.application.config.middleware.insert_before 0, Rack::Cors do
  allow do
    origins '*'
    resource '*',
      headers: :any,
      methods: [:get, :post, :put, :patch, :delete, :options, :head]
  end
end
```

## Testing

```bash
# Run all tests
docker-compose exec web bundle exec rails test

# Run specific test file
docker-compose exec web bundle exec rails test test/controllers/posts_controller_test.rb
```

## Deployment

For production deployment:

1. Update `POSTGRES_PASSWORD` and other sensitive environment variables
2. Set `RAILS_ENV=production`
3. Configure `SECRET_KEY_BASE`
4. Set up proper SSL/TLS termination
5. Configure production database credentials

## Troubleshooting

### Database connection issues
```bash
# Check if PostgreSQL is running
docker-compose ps

# View database logs
docker-compose logs db

# Recreate database
docker-compose exec web bundle exec rails db:drop db:create db:migrate
```

### Port already in use
```bash
# Stop all containers
docker-compose down

# Or change ports in docker-compose.yml
```

### Bundle install issues
```bash
# Rebuild the image
docker-compose build --no-cache web
```

## License

This project is open source.
