# Todo API Integration - Frontend

This document explains how to use the dummy API files created to interact with the `be_todolist` backend.

## 📁 Files Created

### 1. Types Definition (`src/types/todo.ts`)

- **Purpose**: TypeScript type definitions matching the backend schema
- **Contains**: `Todo`, `NewTodo`, `UpdateTodo`, `TodosResponse`, `TodoQueryParams` interfaces
- **Usage**: Import these types for type safety in your components

### 2. API Service (`src/services/todoApi.ts`)

- **Purpose**: Main API service for interacting with the backend
- **Contains**:
  - `TodoApiService`: Core API methods (GET, POST, PUT, DELETE)
  - `DummyTodoService`: Example/demo functions with console logging
- **Features**:
  - ✅ Full CRUD operations
  - ✅ Query parameter support (filtering, pagination, sorting)
  - ✅ Error handling
  - ✅ TypeScript type safety

### 3. React Demo Component (`src/components/TodoApiDemo.tsx`)

- **Purpose**: Interactive UI component demonstrating API usage
- **Features**:
  - ✅ Button-based API testing
  - ✅ Real-time data display
  - ✅ Loading states and error handling
  - ✅ Formatted todo display with priorities and dates

### 4. Standalone Test File (`src/testApi.ts`)

- **Purpose**: Independent API testing without UI
- **Usage**: Can be run in browser console or with testing tools

## 🚀 How to Use

### Prerequisites

1. **Backend Running**: Make sure `be_todolist` is running on `http://localhost:8080`
2. **Frontend Setup**: The frontend should be set up with the new Node.js version

### Method 1: Using the React UI

1. Start the frontend development server:

   ```bash
   cd fe_todolist
   npm run dev
   ```

2. Open the application in your browser (usually `http://localhost:5173`)

3. Use the interactive buttons to test different API endpoints:
   - **📋 Load All Todos**: Fetch all todos
   - **✅ Load Completed**: Filter completed todos only
   - **⚡ Load High Priority**: Filter high priority todos
   - **➕ Create Sample Todo**: Create a new todo
   - **📄 Load Paginated**: Test pagination
   - **🎬 Run Full Demo**: Execute all API operations

### Method 2: Direct API Service Usage

```typescript
import { TodoApiService } from './services/todoApi';

// Example: Fetch all todos
const todos = await TodoApiService.getTodos();

// Example: Create a new todo
const newTodo = await TodoApiService.createTodo({
  title: 'My New Task',
  priority: 'HIGH',
  completed: false,
});

// Example: Fetch with filters
const highPriorityTodos = await TodoApiService.getTodos({
  priority: 'HIGH',
  completed: false,
  sort: 'date',
  order: 'desc',
});
```

### Method 3: Using Demo Functions

```typescript
import { DummyTodoService } from './services/todoApi';

// These functions include console logging for debugging
await DummyTodoService.fetchAllTodos();
await DummyTodoService.createSampleTodo();
await DummyTodoService.runFullDemo();
```

## 🔧 API Endpoints Covered

| Method | Endpoint     | Purpose                             | Example Usage                                           |
| ------ | ------------ | ----------------------------------- | ------------------------------------------------------- |
| GET    | `/todos`     | Fetch todos with optional filtering | `TodoApiService.getTodos({ completed: true })`          |
| POST   | `/todos`     | Create a new todo                   | `TodoApiService.createTodo({ title: 'New Task' })`      |
| PUT    | `/todos/:id` | Update an existing todo             | `TodoApiService.updateTodo('123', { completed: true })` |
| DELETE | `/todos/:id` | Delete a todo                       | `TodoApiService.deleteTodo('123')`                      |

## 📋 Query Parameters Supported

- `completed`: boolean - Filter by completion status
- `priority`: 'LOW' | 'MEDIUM' | 'HIGH' - Filter by priority
- `dateGte`: string (ISO date) - Filter todos with date >= value
- `dateLte`: string (ISO date) - Filter todos with date <= value
- `page`: number - Page number for pagination
- `limit`: number - Items per page
- `sort`: string - Field to sort by ('id', 'title', 'completed', 'date', 'priority')
- `order`: 'asc' | 'desc' - Sort order

## 🐛 Troubleshooting

### Backend Not Responding

1. Check if backend is running: `http://localhost:8080/api-docs`
2. Verify the API key is correct in `todoApi.ts`
3. Check CORS settings in backend

### Type Errors

- Make sure you're using `import type { ... }` for TypeScript types
- Verify all interfaces match the backend schema

### Network Errors

- Check browser console for detailed error messages
- Verify the API base URL in `todoApi.ts`
- Ensure the backend is accessible from the frontend

## 💡 Tips

1. **Console Logging**: The `DummyTodoService` functions include detailed console logging for debugging
2. **Error Handling**: All API calls include proper error handling and user feedback
3. **Type Safety**: Use the provided TypeScript types for better development experience
4. **Testing**: Use the standalone test file for automated testing scenarios

## 🎯 Next Steps

1. Customize the API service for your specific needs
2. Add authentication if required
3. Implement more advanced filtering logic
4. Add optimistic updates for better UX
5. Consider adding caching for frequently accessed data
