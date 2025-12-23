# Next-WebFlux

A real-time stock ticker application demonstrating reactive programming with Spring WebFlux (Server-Sent Events) and Next.js.

## Overview

This project showcases a full-stack reactive application featuring:

- **Backend**: Spring Boot 3.5.6 with WebFlux for reactive, non-blocking streams
- **Frontend**: Next.js 16 with React 19 for real-time UI updates
- **Communication**: Server-Sent Events (SSE) for one-way streaming from server to client
- **Architecture**: Monorepo with separate client and server applications

## Features

- 🚀 Real-time stock price updates via WebFlux streams
- 📊 Live ticker display with 12 preconfigured stocks
- 💹 Price change indicators (green for gains, red for losses)
- ⚡ Flash animation when stocks update
- 🔄 Automatic reconnection handling
- 🐳 Docker support for production deployment

## Tech Stack

### Backend

- **Java 17**
- **Spring Boot 3.5.6**
- **Spring WebFlux** (reactive streams)
- **Lombok** (reduced boilerplate)
- **Maven** (build tool)

### Frontend

- **Next.js 16.1.1**
- **React 19.2.3**
- **TypeScript**
- **Tailwind CSS 4**
- **pnpm** (package manager)

## Project Structure

```none
next-webflux/
├── client/                 # Next.js frontend application
│   ├── app/
│   │   ├── components/     # React components
│   │   └── page.tsx        # Main page
│   └── package.json
├── server/                 # Spring Boot backend application
│   ├── src/main/java/
│   │   └── com/acme/api/
│   │       ├── controller/ # REST controllers
│   │       ├── service/     # Business logic
│   │       ├── model/      # Domain models
│   │       ├── config/     # Configuration
│   │       └── util/       # Utilities
│   └── pom.xml
├── docker-compose.yml      # Production deployment
└── Makefile               # Development commands
```

## Getting Started

### Prerequisites

- **Java 17+**
- **Node.js 24+** (or use Docker)
- **Maven 3.9+**
- **pnpm** (or npm/yarn)
- **Docker** (optional, for production)

### Development

#### Start Both Services

```bash
make dev
```

This starts both the server (port 8080) and client (port 3000) in parallel.

#### Start Individually

```bash
# Server only
make dev-server

# Client only
make dev-client
```

#### Stop Services

```bash
make stop
```

### Production

#### Using Docker Compose

```bash
# Start containers
make up

# Stop containers
make down

# View logs
make logs
```

#### Manual Build

```bash
# Build both
make build

# Or individually
make build-server
make build-client
```

## API Endpoints

### Server (<http://localhost:8080>)
>
- `GET /api/hello` - Simple hello message
- `GET /api/hello/{name}` - Personalized hello
- `GET /api/stocks/stream` - SSE stream of stock updates
- `GET /api/stocks` - Get all stock tickers
- `GET /api/items` - Get sample items
- `GET /actuator/health` - Health check

### Client (<http://localhost:3000>)

- Main page displays the live stock ticker

## Development Commands

See all available commands:

```bash
make help
```

## Architecture

### Reactive Streams

The application uses Spring WebFlux's reactive streams (`Flux`) to emit stock updates:

1. **Server**: `Flux.interval()` generates updates every 2 seconds
2. **Random Selection**: A random stock is selected and its price is updated
3. **SSE Stream**: Updates are sent to clients via Server-Sent Events
4. **Client**: React component receives updates and updates the UI in real-time

### CORS Configuration

CORS is configured to allow the Next.js client (port 3000) to connect to the Spring Boot server (port 8080).

## Environment Variables

### Client

- `NEXT_PUBLIC_API_URL` - API server URL (default: `http://localhost:8080`)

### Server

- `SPRING_PROFILES_ACTIVE` - Spring profile (default: `production` in Docker)

## Docker

### Images

- **Server**: Multi-stage Maven build with JDK 17
- **Client**: Multi-stage Node.js build with Next.js standalone output

### Network

Both containers run on a shared Docker network for internal communication.
