# Docker Deployment Guide

This guide explains how to build and deploy the Next.js application using Docker.

## Prerequisites

- Docker Engine 20.10+
- Docker Compose v2.0+ (optional, but recommended)

## Quick Start

### Using Docker Compose (Recommended)

The easiest way to run the application:

```bash
# Build and start the container in detached mode
docker-compose up -d

# View real-time logs
docker-compose logs -f

# Stop the container
docker-compose down
```

### Using NPM Scripts

We've provided convenient npm scripts for Docker operations:

```bash
# Build the Docker image
npm run docker:build

# Run the container
npm run docker:run

# Stop and remove the container
npm run docker:stop

# Using Docker Compose
npm run docker:compose:up
npm run docker:compose:down
npm run docker:compose:logs
```

## Manual Docker Commands

### Build the Image

```bash
docker build -t next-test-app .
```

### Run the Container

```bash
# Basic run
docker run -p 3000:3000 next-test-app

# Run with custom name and detached mode
docker run -d -p 3000:3000 --name next-test-app next-test-app

# Run with environment variables
docker run -d -p 3000:3000 \
  -e NODE_ENV=production \
  -e NEXT_TELEMETRY_DISABLED=1 \
  --name next-test-app \
  next-test-app
```

### Container Management

```bash
# View logs
docker logs -f next-test-app

# Stop the container
docker stop next-test-app

# Start the container
docker start next-test-app

# Remove the container
docker rm next-test-app

# Remove the image
docker rmi next-test-app
```

## Dockerfile Details

The Dockerfile uses a **multi-stage build** for optimal image size and security:

### Stage 1: Dependencies (deps)

- Based on Node.js 20 Alpine Linux
- Installs production dependencies only
- Uses `npm ci` for reproducible builds

### Stage 2: Builder

- Copies dependencies from stage 1
- Builds the Next.js application
- Disables telemetry for privacy

### Stage 3: Runner (Production)

- Minimal runtime image
- Runs as non-root user (nextjs:nodejs)
- Uses standalone output for smallest image size
- Only includes necessary files

## Image Size

The final Docker image is optimized to be as small as possible:

- Base: Alpine Linux (~5 MB)
- Node.js runtime: ~50 MB
- Application: ~100-150 MB
- **Total: ~200-250 MB**

## Environment Variables

You can customize the application behavior using environment variables:

| Variable                  | Default      | Description               |
| ------------------------- | ------------ | ------------------------- |
| `NODE_ENV`                | `production` | Node environment          |
| `PORT`                    | `3000`       | Application port          |
| `HOSTNAME`                | `0.0.0.0`    | Bind hostname             |
| `NEXT_TELEMETRY_DISABLED` | `1`          | Disable Next.js telemetry |

### Using Environment Variables

**With docker run:**

```bash
docker run -d -p 3000:3000 \
  -e NODE_ENV=production \
  -e PORT=3000 \
  --name next-test-app \
  next-test-app
```

**With docker-compose:**
Edit the `docker-compose.yml` file or use a `.env` file:

```bash
NODE_ENV=production
PORT=3000
NEXT_TELEMETRY_DISABLED=1
```

## Port Configuration

By default, the application runs on port 3000. To use a different port:

```bash
# Map to port 8080 on host
docker run -p 8080:3000 next-test-app

# Access at http://localhost:8080
```

## Health Check

The Docker Compose configuration includes a health check that:

- Runs every 30 seconds
- Checks if the application responds on port 3000
- Retries 3 times before marking as unhealthy
- Waits 40 seconds before starting checks

View health status:

```bash
docker-compose ps
```

## Production Deployment

### Best Practices

1. **Use Docker Compose** for easier management
2. **Set up proper logging** to monitor your application
3. **Use environment variables** for configuration
4. **Enable health checks** for better reliability
5. **Run as non-root** (already configured in Dockerfile)
6. **Keep images updated** regularly

### Example Production Setup

```bash
# Build with specific tag
docker build -t next-test-app:1.0.0 .

# Run with restart policy
docker run -d \
  --name next-test-app \
  --restart unless-stopped \
  -p 3000:3000 \
  next-test-app:1.0.0
```

## Troubleshooting

### Container won't start

```bash
# Check logs
docker logs next-test-app

# Check if port is already in use
netstat -an | grep 3000
```

### Image is too large

The Dockerfile is already optimized with multi-stage builds. If you need smaller:

- Remove unnecessary dependencies
- Use `.dockerignore` to exclude files
- Consider using `alpine` base images

### Build fails

```bash
# Clean Docker cache
docker builder prune

# Rebuild without cache
docker build --no-cache -t next-test-app .
```

## Advanced Configuration

### Custom Build Arguments

```bash
docker build \
  --build-arg NODE_VERSION=20 \
  -t next-test-app .
```

### Volume Mounting (Development)

For development with hot reload:

```bash
docker run -d \
  -p 3000:3000 \
  -v $(pwd):/app \
  -v /app/node_modules \
  next-test-app
```

### Docker Hub Deployment

```bash
# Tag the image
docker tag next-test-app:latest yourusername/next-test-app:latest

# Push to Docker Hub
docker push yourusername/next-test-app:latest
```

## Security Considerations

✅ **Implemented in this Dockerfile:**

- Non-root user execution
- Minimal base image (Alpine)
- Multi-stage builds (no build tools in final image)
- Specific package versions
- Health checks

🔒 **Additional recommendations:**

- Scan images regularly with `docker scan`
- Use secrets for sensitive data
- Keep base images updated
- Implement network policies
- Use read-only file systems where possible

## Support

For issues related to:

- **Docker:** Check the official [Docker documentation](https://docs.docker.com/)
- **Next.js:** See [Next.js deployment docs](https://nextjs.org/docs/deployment)
- **This project:** Open an issue in the repository
