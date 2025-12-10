# Socket.IO Server

A real-time WebSocket server built with Socket.IO and Express.

## Features

- ✅ Real-time bidirectional communication
- 👥 User management and tracking
- 💬 Public and private messaging
- 🚪 Room-based communication
- ⌨️ Typing indicators
- 🔄 Auto-reconnection support
- 🐳 Docker support
- 🏥 Health check endpoint

## Getting Started

### Using Docker (Recommended)

1. **Start the server:**
   ```bash
   docker-compose up
   ```

2. **The server will be available at:** `http://localhost:3001`

3. **Stop the server:**
   ```bash
   docker-compose down
   ```

### Local Development (Without Docker)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Copy environment variables:**
   ```bash
   cp .env.example .env
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Start production server:**
   ```bash
   npm start
   ```

## API Endpoints

### Health Check
```
GET /health
```
Returns server status and connected clients count.

### Get Connected Users
```
GET /users
```
Returns list of all connected users.

## Socket.IO Events

### Client → Server Events

| Event | Payload | Description |
|-------|---------|-------------|
| `register` | `{ username: string }` | Register user with username |
| `message` | `{ message: string }` | Send public message |
| `private:message` | `{ to: string, message: string }` | Send private message |
| `room:join` | `roomName: string` | Join a room |
| `room:leave` | `roomName: string` | Leave a room |
| `room:message` | `{ room: string, message: string }` | Send message to room |
| `typing:start` | `{ room?: string }` | Indicate typing started |
| `typing:stop` | `{ room?: string }` | Indicate typing stopped |

### Server → Client Events

| Event | Payload | Description |
|-------|---------|-------------|
| `users:update` | `User[]` | Updated list of connected users |
| `message` | `MessageData` | New public message |
| `private:message` | `PrivateMessageData` | New private message |
| `room:user-joined` | `{ socketId, username, room }` | User joined room |
| `room:user-left` | `{ socketId, username, room }` | User left room |
| `room:message` | `RoomMessageData` | New room message |
| `typing:start` | `{ socketId, username }` | User started typing |
| `typing:stop` | `{ socketId }` | User stopped typing |
| `user:disconnected` | `{ socketId, username }` | User disconnected |

## Environment Variables

```env
NODE_ENV=development
PORT=3001
CORS_ORIGIN=http://localhost:5173
```

## Testing the Server

You can test the server using a Socket.IO client or the browser console:

```javascript
import { io } from 'socket.io-client';

const socket = io('http://localhost:3001');

socket.on('connect', () => {
  console.log('Connected:', socket.id);
  
  // Register user
  socket.emit('register', { username: 'John' });
  
  // Send message
  socket.emit('message', { message: 'Hello World!' });
});

socket.on('message', (data) => {
  console.log('New message:', data);
});
```

## Docker Commands

- **Build and start:**
  ```bash
  docker-compose up --build
  ```

- **Run in detached mode:**
  ```bash
  docker-compose up -d
  ```

- **View logs:**
  ```bash
  docker-compose logs -f socket-server
  ```

- **Restart:**
  ```bash
  docker-compose restart socket-server
  ```

## Project Structure

```
socker-server/
├── src/
│   └── server.js       # Main Socket.IO server
├── Dockerfile
├── docker-compose.yml
├── package.json
├── .env
└── README.md
```

## Integration with Frontend

In your React app (ui-demo), install socket.io-client:

```bash
npm install socket.io-client
```

Then connect to the server:

```javascript
import { io } from 'socket.io-client';

const socket = io('http://localhost:3001');
```
