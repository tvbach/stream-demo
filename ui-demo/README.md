# UI Demo - React Application

A React frontend application built with Vite and Docker.

## Getting Started

### Using Docker (Recommended)

1. **Start the development server:**
   ```bash
   docker-compose up
   ```

2. **Access the application:**
   Open your browser and navigate to `http://localhost:5173`

3. **Stop the server:**
   ```bash
   docker-compose down
   ```

### Local Development (Without Docker)

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

## Docker Commands

- **Build and start containers:**
  ```bash
  docker-compose up --build
  ```

- **Run in detached mode:**
  ```bash
  docker-compose up -d
  ```

- **View logs:**
  ```bash
  docker-compose logs -f
  ```

- **Rebuild containers:**
  ```bash
  docker-compose build --no-cache
  ```

## Production Deployment

To build and run the production version:

```bash
docker build --target production -t ui-demo-prod .
docker run -p 8080:80 ui-demo-prod
```

## Features

- ⚡️ Vite for fast development
- ⚛️ React 18
- 🐳 Docker support for development and production
- 🔥 Hot Module Replacement (HMR)
- 📦 Optimized production build with Nginx

## Project Structure

```
ui-demo/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── public/
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── vite.config.js
├── package.json
└── index.html
```
