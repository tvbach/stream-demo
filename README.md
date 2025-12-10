# Demo Project

A full-stack application with React frontend, Rails API backend, Socket.IO server, and PostgreSQL database.

## 🚀 Quick Start

Start all services with Docker Compose:

```bash
docker-compose up
```

Or run in detached mode:

```bash
docker-compose up -d
```

## 📦 Services

| Service | Port | URL | Description |
|---------|------|-----|-------------|
| **UI Demo** | 5173 | http://localhost:5173 | React frontend (Vite) |
| **API App** | 3000 | http://localhost:3000 | Rails API backend |
| **Socket Server** | 4000 | http://localhost:4000 | Socket.IO server |
| **PostgreSQL** | 5432 | localhost:5432 | Database |

## 🛠️ Docker Commands

### Start all services
```bash
docker-compose up
```

### Start specific service
```bash
docker-compose up ui-demo
docker-compose up api-app
docker-compose up socket-server
```

### Stop all services
```bash
docker-compose down
```

### Rebuild containers
```bash
docker-compose up --build
```

### View logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f ui-demo
docker-compose logs -f socket-server
docker-compose logs -f api-app
```

### Execute commands in containers
```bash
# Rails console
docker-compose exec api-app rails console

# Node.js shell
docker-compose exec socket-server sh

# Install npm packages
docker-compose exec ui-demo npm install <package-name>
```

### Remove all containers and volumes
```bash
docker-compose down -v
```

## 📁 Project Structure

```
demo/
├── api-app/              # Rails API backend
│   ├── Dockerfile
│   └── docker-compose.yml
├── socker-server/        # Socket.IO server
│   ├── Dockerfile
│   └── docker-compose.yml
├── ui-demo/              # React frontend
│   ├── Dockerfile
│   └── docker-compose.yml
└── docker-compose.yml    # Main compose file (all services)
```

## 🔧 Development

### Hot Reload
All services support hot reload:
- **React**: Vite HMR automatically reloads on file changes
- **Socket.IO**: Nodemon restarts server on changes
- **Rails**: Changes are reflected automatically

### Environment Variables
Each service has its own environment configuration:
- **ui-demo**: Uses `.env` or `vite.config.js`
- **socket-server**: Uses `.env` file
- **api-app**: Uses Rails environment files

## 🔌 Service Communication

- Frontend connects to API: `http://localhost:3000`
- Frontend connects to Socket.IO: `http://localhost:4000`
- All services communicate through `demo-network`

## 📝 First Time Setup

1. **Start all services:**
   ```bash
   docker-compose up
   ```

2. **Setup Rails database** (in another terminal):
   ```bash
   docker-compose exec api-app rails db:create db:migrate db:seed
   ```

3. **Access the application:**
   - Frontend: http://localhost:5173
   - API: http://localhost:3000
   - Socket.IO: http://localhost:4000

## 🐛 Troubleshooting

### Port already in use
```bash
# Find and kill process using the port
lsof -ti:5173 | xargs kill -9
lsof -ti:3000 | xargs kill -9
lsof -ti:4000 | xargs kill -9
```

### Reset everything
```bash
docker-compose down -v
docker-compose up --build
```

### Container won't start
```bash
# Check logs
docker-compose logs <service-name>

# Rebuild specific service
docker-compose up --build <service-name>
```

## 📚 Technologies

- **Frontend**: React 18, Vite
- **Backend API**: Ruby on Rails (API mode)
- **Real-time**: Socket.IO
- **Database**: PostgreSQL
- **Container**: Docker, Docker Compose
