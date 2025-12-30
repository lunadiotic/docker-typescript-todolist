# Todo List App

A simple TypeScript todo list application with Express.js and JSON file-based database.

## Installation

```bash
npm install
```

## Development

Run with TypeScript directly:

```bash
npm run dev
```

## Build & Run

Build the project:

```bash
npm run build
```

Run the compiled JavaScript:

```bash
npm start
```

Watch mode (auto-rebuild on changes):

```bash
npm run watch
```

## API Endpoints

### Get all todos
```
GET /todos
```

### Get todo by ID
```
GET /todos/:id
```

### Create a new todo
```
POST /todos
Body: { "title": "Task name", "description": "Optional description" }
```

### Update a todo
```
PUT /todos/:id
Body: { "title": "Updated title", "description": "Updated description", "completed": true/false }
```

### Toggle todo completion
```
PATCH /todos/:id/toggle
```

### Delete a todo
```
DELETE /todos/:id
```

### Health check
```
GET /health
```

## Example Requests

Create a todo:
```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn TypeScript", "description": "Complete TypeScript course"}'
```

Get all todos:
```bash
curl http://localhost:3000/todos
```

Toggle a todo:
```bash
curl -X PATCH http://localhost:3000/todos/1/toggle
```

Delete a todo:
```bash
curl -X DELETE http://localhost:3000/todos/1
```

## Database

Todos are stored in `data/todos.json`. The file is automatically created on first run.

## Project Structure

```
.
├── src/
│   ├── server.ts      # Express server and routes
│   └── database.ts    # Todo CRUD operations
├── dist/              # Compiled JavaScript (generated)
├── data/              # JSON database files (generated)
│   └── todos.json
├── package.json
├── tsconfig.json
└── README.md
```
