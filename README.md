# Docker Fullstack Application

 In order to run this application you are required to have the Docker Desktop application installed!

# Application

Presents a simple frontend allowing CRUD operations on employees

## Components

1. Frontend

- Written in React, using Primereact for components

2. Backend

- Written in Java, using Spring Boot

3. Database

- Uses PostgreSQL

4. Docker

- Docker + Docker Compose

## Running the application

````bash
git clone https://github.com/RaduMusoaie/docker-fullstack-app
cd docker-fullstack-app
docker-compose up --build
````

Then:

- Frontend at http://localhost (80 port)
- Backend at http://localhost:8080/api/employees
- Database at http://localhost:5432 (user and password from `docker-compose.yaml`)



