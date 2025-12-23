.PHONY: help dev-server dev-client dev stop clean build-server build-client build up down logs

help: ## Show this help message
	@echo 'Usage: make [target]'
	@echo ''
	@echo 'Available targets:'
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-15s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

dev-server: ## Start the Spring Boot server in development mode
	@echo "Starting WebFlux server..."
	cd server && mvn spring-boot:run

dev-client: ## Start the Next.js client in development mode
	@echo "Starting Next.js client..."
	cd client && pnpm dev

dev: ## Start both client and server in development mode (in parallel)
	@echo "Starting both client and server..."
	@make -j2 dev-server dev-client

stop: ## Stop all running development servers
	@echo "Stopping development servers..."
	@pkill -f "spring-boot:run" || true
	@pkill -f "next dev" || true

clean: ## Clean build artifacts
	@echo "Cleaning build artifacts..."
	cd server && mvn clean
	cd client && rm -rf .next node_modules

build-server: ## Build the server JAR
	@echo "Building server..."
	cd server && mvn clean package -DskipTests

build-client: ## Build the client
	@echo "Building client..."
	cd client && pnpm build

build: build-server build-client ## Build both client and server

up: ## Start production containers with docker-compose
	@echo "Starting production containers..."
	docker-compose up -d

down: ## Stop production containers
	@echo "Stopping production containers..."
	docker-compose down

logs: ## Show logs from production containers
	docker-compose logs -f

