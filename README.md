# Multi-Container Application

A 3-tier containerized web application built using Docker Compose with a frontend, Node.js/Express backend, and MongoDB database.

## Architecture

```text
User
  ↓
Frontend (Nginx)
  ↓
Backend (Node.js + Express)
  ↓
MongoDB
```

## Technologies Used

* Docker
* Docker Compose
* Node.js
* Express.js
* MongoDB
* Mongoose
* Nginx
* HTML
* JavaScript

## Project Structure

```text
multi-container-application/
│
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── Dockerfile
│   └── index.html
│
└── docker-compose.yml
```

## Features

* Containerized frontend, backend, and database services
* Frontend served using Nginx
* REST API built with Node.js and Express
* MongoDB integration using Mongoose
* User input processing through the backend API
* Application logs stored persistently in MongoDB
* Docker volume configured for MongoDB data persistence
* Services managed using Docker Compose

## How to Run

### Prerequisites

Make sure you have:

* Docker Desktop
* Git

### 1. Clone the repository

```bash
git clone https://github.com/vishvakarthik-2592005/multi-container-application.git
cd multi-container-application
```

### 2. Build and start the containers

```bash
docker compose up --build
```

This starts three services:

* Frontend
* Backend
* MongoDB

### 3. Open the application

Open:

```text
http://localhost:3031
```

Enter some text and click **Submit**.

The backend processes the input and returns the converted output.

### 4. Verify MongoDB data

Open another terminal:

```bash
docker exec -it mongodb mongosh
```

Then:

```javascript
use mydb
db.logs.find().pretty()
```

The stored input and output records should be displayed.

## Docker Services

| Service  | Technology        | Port      |
| -------- | ----------------- | --------- |
| Frontend | Nginx             | 3031 → 80 |
| Backend  | Node.js / Express | 5000      |
| Database | MongoDB 7         | 27017     |

## Data Persistence

MongoDB uses a Docker named volume:

```text
mongo_data
```

This allows MongoDB data to persist even when the containers are stopped or recreated.

## Stopping the Application

Press:

```text
Ctrl + C
```

or run:

```bash
docker compose down
```

## Author

Vishva Karthik
GitHub: https://github.com/vishvakarthik-2592005
