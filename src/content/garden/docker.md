---
title: 'Docker'
description: Docker Commands
created: '2025-02-25'
updated: '2026-02-25'
status: 'seeds'
tags:
  - docker
---

## Docker Commands

```bash
# List all running containers
docker ps

# List all containers (running and stopped)
docker ps -a

# Start a container
docker start <container_name_or_id>

# Stop a container
docker stop <container_name_or_id>

# Restart a container
docker restart <container_name_or_id>

# Remove a container
docker rm <container_name_or_id>

# Remove all stopped containers
docker container prune

# List all images
docker images

# Remove an image
docker rmi <image_name_or_id>

# Remove all unused images
docker image prune -a

# Build an image from a Dockerfile
docker build -t <image_name> .

# Run a container from an image
docker run -d -p <host_port>:<container_port> <image_name>

# View logs of a container
docker logs <container_name_or_id>

# Follow logs in real-time
docker logs -f <container_name_or_id>

# Execute a command in a running container
docker exec -it <container_name_or_id> <command>

# View container processes
docker top <container_name_or_id>

# View container resource usage
docker stats

# View detailed information about a container
docker inspect <container_name_or_id>

# View detailed information about an image
docker inspect <image_name_or_id>

# List all networks
docker network ls

# Create a network
docker network create <network_name>

# Remove a network
docker network rm <network_name>

# Connect a container to a network
docker network connect <network_name> <container_name_or_id>

# Disconnect a container from a network
docker network disconnect <network_name> <container_name_or_id>

# List all volumes
docker volume ls

# Create a volume
docker volume create <volume_name>

# Remove a volume
docker volume rm <volume_name>

# Remove all unused volumes
docker volume prune

# View Docker system information
docker info

# View Docker version
docker version

# Clean up unused Docker resources
docker system prune

# Clean up everything including networks and volumes
docker system prune -a

# Clean up everything including networks, volumes, and images
docker system prune -a -f
```