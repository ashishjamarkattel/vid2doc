SHELL:=/bin/bash
.PHONY: help start-all stop-all start-backend stop-backend start-frontend stop-frontend logs

DOCKER_COMPOSE := docker compose

help:
	@echo "Usage: make [target]"
	@echo ""
	@echo "Targets:"
	@echo "  start-all         Build and start both frontend and backend services."
	@echo "  stop-all          Stop all services."
	@echo "  start-backend     Build and start the backend service."
	@echo "  stop-backend      Stop the backend service."
	@echo "  start-frontend    Build and start the frontend service."
	@echo "  stop-frontend     Stop the frontend service."
	@echo "  logs              Tail the logs for all services."
	@echo "  logs-backend      Tail the logs for the backend service."
	@echo "  logs-frontend     Tail the logs for the frontend service."

start-all: ## Build and start both frontend and backend services.
	@echo "Starting all services..."
	@$(DOCKER_COMPOSE) up --build -d

stop-all: ## Stop all services.
	@echo "Stopping all services..."
	@$(DOCKER_COMPOSE) down

start-backend: ## Build and start the backend service.
	@echo "Starting backend service..."
	@$(DOCKER_COMPOSE) up --build -d backend

stop-backend: ## Stop the backend service.
	@echo "Stopping backend service..."
	@$(DOCKER_COMPOSE) stop backend

start-frontend: ## Build and start the frontend service.
	@echo "Starting frontend service..."
	@$(DOCKER_COMPOSE) up --build -d frontend

stop-frontend: ## Stop the frontend service.
	@echo "Stopping frontend service..."
	@$(DOCKER_COMPOSE) stop frontend

logs: ## Tail the logs for all services.
	@echo "Tailing logs for all services..."
	@$(DOCKER_COMPOSE) logs -f

logs-backend: ## Tail the logs for the backend service.
	@echo "Tailing logs for backend service..."
	@$(DOCKER_COMPOSE) logs -f backend

logs-frontend: ## Tail the logs for the frontend service.
	@echo "Tailing logs for frontend service..."
	@$(DOCKER_COMPOSE) logs -f frontend