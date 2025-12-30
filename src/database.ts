import * as fs from 'fs';
import * as path from 'path';

interface Todo {
	id: number;
	title: string;
	description?: string;
	completed: boolean;
	createdAt: Date;
}

const DB_FILE = path.join(__dirname, '../data/todos.json');

// Ensure data directory exists
function ensureDataDirectory() {
	const dir = path.dirname(DB_FILE);
	if (!fs.existsSync(dir)) {
		fs.mkdirSync(dir, { recursive: true });
	}
}

// Initialize database if it doesn't exist
function initializeDatabase() {
	ensureDataDirectory();
	if (!fs.existsSync(DB_FILE)) {
		fs.writeFileSync(DB_FILE, JSON.stringify([], null, 2));
	}
}

// Load all todos from JSON file
function loadTodos(): Todo[] {
	try {
		const data = fs.readFileSync(DB_FILE, 'utf-8');
		return JSON.parse(data);
	} catch (error) {
		console.error('Error loading todos:', error);
		return [];
	}
}

// Save todos to JSON file
function saveTodos(todos: Todo[]) {
	try {
		fs.writeFileSync(DB_FILE, JSON.stringify(todos, null, 2));
	} catch (error) {
		console.error('Error saving todos:', error);
	}
}

// Get all todos
export function getAllTodos(): Todo[] {
	return loadTodos();
}

// Get todo by ID
export function getTodoById(id: number): Todo | undefined {
	const todos = loadTodos();
	return todos.find((todo) => todo.id === id);
}

// Add new todo
export function addTodo(title: string, description?: string): Todo {
	const todos = loadTodos();
	const newId = todos.length > 0 ? Math.max(...todos.map((t) => t.id)) + 1 : 1;

	const newTodo: Todo = {
		id: newId,
		title,
		description,
		completed: false,
		createdAt: new Date(),
	};

	todos.push(newTodo);
	saveTodos(todos);
	return newTodo;
}

// Update todo
export function updateTodo(
	id: number,
	updates: Partial<Omit<Todo, 'id' | 'createdAt'>>
): Todo | undefined {
	const todos = loadTodos();
	const index = todos.findIndex((todo) => todo.id === id);

	if (index === -1) return undefined;

	todos[index] = { ...todos[index], ...updates };
	saveTodos(todos);
	return todos[index];
}

// Toggle todo completion
export function toggleTodo(id: number): Todo | undefined {
	const todo = getTodoById(id);
	if (!todo) return undefined;

	return updateTodo(id, { completed: !todo.completed });
}

// Delete todo
export function deleteTodo(id: number): boolean {
	const todos = loadTodos();
	const filteredTodos = todos.filter((todo) => todo.id !== id);

	if (filteredTodos.length === todos.length) return false;

	saveTodos(filteredTodos);
	return true;
}

// Initialize database on module load
initializeDatabase();
