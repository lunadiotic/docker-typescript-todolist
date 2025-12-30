import express, { Request, Response } from 'express';
import path from 'path';
import {
	getAllTodos,
	getTodoById,
	addTodo,
	updateTodo,
	toggleTodo,
	deleteTodo,
} from './database';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname, '../public')));

// Routes

// GET all todos
app.get('/todos', (req: Request, res: Response) => {
	try {
		const todos = getAllTodos();
		res.json({ success: true, data: todos });
	} catch (error) {
		res.status(500).json({ success: false, error: 'Failed to fetch todos' });
	}
});

// GET todo by ID
app.get('/todos/:id', (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id);
		const todo = getTodoById(id);

		if (!todo) {
			return res.status(404).json({ success: false, error: 'Todo not found' });
		}

		res.json({ success: true, data: todo });
	} catch (error) {
		res.status(500).json({ success: false, error: 'Failed to fetch todo' });
	}
});

// POST create new todo
app.post('/todos', (req: Request, res: Response) => {
	try {
		const { title, description } = req.body;

		if (!title || typeof title !== 'string') {
			return res
				.status(400)
				.json({
					success: false,
					error: 'Title is required and must be a string',
				});
		}

		const newTodo = addTodo(title, description);
		res.status(201).json({ success: true, data: newTodo });
	} catch (error) {
		res.status(500).json({ success: false, error: 'Failed to create todo' });
	}
});

// PUT update todo
app.put('/todos/:id', (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id);
		const { title, description, completed } = req.body;

		const todo = updateTodo(id, { title, description, completed });

		if (!todo) {
			return res.status(404).json({ success: false, error: 'Todo not found' });
		}

		res.json({ success: true, data: todo });
	} catch (error) {
		res.status(500).json({ success: false, error: 'Failed to update todo' });
	}
});

// PATCH toggle todo completion
app.patch('/todos/:id/toggle', (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id);
		const todo = toggleTodo(id);

		if (!todo) {
			return res.status(404).json({ success: false, error: 'Todo not found' });
		}

		res.json({ success: true, data: todo });
	} catch (error) {
		res.status(500).json({ success: false, error: 'Failed to toggle todo' });
	}
});

// DELETE todo
app.delete('/todos/:id', (req: Request, res: Response) => {
	try {
		const id = parseInt(req.params.id);
		const deleted = deleteTodo(id);

		if (!deleted) {
			return res.status(404).json({ success: false, error: 'Todo not found' });
		}

		res.json({ success: true, message: 'Todo deleted successfully' });
	} catch (error) {
		res.status(500).json({ success: false, error: 'Failed to delete todo' });
	}
});

// Health check
app.get('/health', (req: Request, res: Response) => {
	res.json({ status: 'ok' });
});

// Start server
app.listen(PORT, () => {
	console.log(`✅ Server running on http://localhost:${PORT}`);
	console.log(`🎨 UI: http://localhost:${PORT}`);
	console.log(`📝 API: http://localhost:${PORT}/todos`);
});
