# Ya Basa – Kitchen & Bar

A full-stack restaurant management and ordering application built with React, Node.js, Express, PostgreSQL and Prisma. Designed for containerized deployment and cloud-native infrastructure.

## Project Overview

Ya Basa provides a restaurant website with customer-facing features and an administrative console for restaurant operations.

### Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite |
| Backend | Node.js, Express.js |
| Database | PostgreSQL 16 |
| ORM | Prisma |
| Containerization | Docker, Docker Compose |
| Web Server | Nginx |
| CI/CD | Jenkins |
| Container Registry | Amazon ECR |
| Orchestration | Kubernetes, Amazon EKS |
| Monitoring | Prometheus, Grafana |
| Cloud | AWS |

## Architecture

```text
             Customer / Admin
                    |
                    v
              React Frontend
                    |
                    v
                Nginx
                    |
                    v
             Express Backend
                    |
                    v
              Prisma ORM
                    |
                    v
              PostgreSQL
```

Cloud deployment workflow:

```text
GitHub → Jenkins → Docker → Amazon ECR → Amazon EKS
                                            |
                                            v
                                      Application
                                            |
                                            v
                                  Prometheus / Grafana
```

## Features

- Restaurant website and menu browsing
- Customer registration and authentication
- Online order management
- Admin order management
- Order status updates
- Table reservation management
- Restaurant settings
- PostgreSQL persistence
- Docker-based deployment
- Kubernetes deployment configuration
- Monitoring with Prometheus and Grafana

## Prerequisites

For local development:

- Node.js 22 or compatible version
- npm
- PostgreSQL 16

For Docker deployment:

- Docker Desktop
- Docker Compose

## Local Development

### 1. Clone the repository

```powershell
git clone https://github.com/RajnandanWale/ya-basa-restaurant.git
cd ya-basa-restaurant
```

### 2. Configure the backend

```powershell
cd backend
npm install
Copy-Item .env.example .env
```

Update the local environment variables in `backend/.env` with your own database connection and a strong JWT secret.

### 3. Initialize the database

```powershell
npx prisma generate
npx prisma db push
npm run seed
```

Run the backend:

```powershell
npm run dev
```

Backend: `http://localhost:5000`

### 4. Start the frontend

Open another terminal:

```powershell
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173`

## Docker Deployment

Docker Compose starts three services:

- PostgreSQL 16
- Node.js backend
- React frontend served through Nginx

### 1. Configure environment variables

From the project root:

```powershell
Copy-Item .env.example .env
```

Edit `.env` and provide your own strong PostgreSQL password and JWT secret.

### 2. Build the application

```powershell
docker compose build
```

### 3. Initialize a fresh database

Start PostgreSQL:

```powershell
docker compose up -d postgres
```

Initialize the schema:

```powershell
docker compose run --rm backend npx prisma db push
```

Run the seed script if the required seed environment variables are configured:

```powershell
docker compose run --rm backend npm run seed
```

### 4. Start the application

```powershell
docker compose up -d
```

Open:

- Frontend: http://localhost:8080
- API health: http://localhost:8080/api/health

Check containers:

```powershell
docker compose ps
```

View logs:

```powershell
docker compose logs -f
```

**Database safety:** PostgreSQL data is stored in a named Docker volume. Avoid `docker compose down -v`, because it removes the database volume.

## Kubernetes Deployment

Kubernetes manifests are included in the repository.

Typical deployment workflow:

1. Build backend and frontend Docker images.
2. Push images to a container registry.
3. Configure database connectivity and Kubernetes Secrets.
4. Deploy the database and application resources.
5. Verify pods, services and ingress.

Useful commands:

```bash
kubectl get nodes
kubectl get pods -A
kubectl get services -A
kubectl get ingress -A
```

Refer to the Kubernetes configuration and deployment documentation for environment-specific instructions.

## AWS Deployment

The project has an AWS deployment workflow using:

- Amazon ECR for container images
- Amazon EKS for Kubernetes orchestration
- Application Load Balancer for application access
- Jenkins for CI/CD

See the AWS deployment documentation in `docs/` for configuration and deployment steps.

Cloud credentials, IAM secrets and production environment variables must be configured independently.

## CI/CD Pipeline

The intended CI/CD workflow:

1. Developer pushes changes to GitHub.
2. Jenkins checks out the repository.
3. Docker images are built.
4. Images are pushed to Amazon ECR.
5. Kubernetes deployments are updated.
6. Deployment health is verified.

## Monitoring

Prometheus and Grafana are used for infrastructure and Kubernetes monitoring.

Monitoring objectives:

- Node availability
- Pod health
- Container resource utilization
- Kubernetes workload status
- Application availability

## Security

- Never commit `.env` files.
- Never publish JWT secrets or database passwords.
- Use Kubernetes Secrets or an appropriate secrets manager.
- Replace all example credentials before deployment.
- Do not publish customer information, order details or private operational data.

## Repository Structure

```text
ya-basa-restaurant/
├── backend/
│   ├── prisma/
│   ├── src/
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   └── nginx.conf
├── k8s/
├── docs/
├── .env.example
├── .gitignore
├── docker-compose.yml
├── backend-deployment.yaml
├── frontend-deployment.yaml
├── db-push-job.yaml
├── db-seed-job.yaml
├── prometheus-values.yaml
├── grafana-values.yaml
└── README.md

## Project Status

The local Docker Compose deployment has been verified with PostgreSQL, backend and frontend containers reporting healthy status.

AWS and Kubernetes deployment evidence and monitoring demonstrations will be documented separately.

## Author

**Rajnandan Wale**

Cloud | DevOps | Site Reliability Engineering

GitHub: https://github.com/RajnandanWale
