import React, { useEffect, useState } from 'react';
import TodoCard from './todo-card';
import listServices from '../../services/services';
import type { TodosProps } from '@/types/todo';

interface TodoCardListProps {
  todos?: TodosProps[];
  loadFunction?: () => Promise<any>;
  isLoading?: boolean;
  error?: string | null;
  emptyMessage?: string;
  onRefresh?: () => void;
}

const TodoCardList: React.FC<TodoCardListProps> = ({
  todos: propTodos,
  loadFunction,
  isLoading = false,
  error = null,
  emptyMessage = 'No todos available',
  onRefresh,
}) => {
  const [todos, setTodos] = useState<TodosProps[]>([]);

  // Use prop todos if provided, otherwise use internal state
  const displayTodos = propTodos || todos;

  useEffect(() => {
    if (loadFunction) {
      const loadTodos = async () => {
        try {
          const response = await loadFunction();
          setTodos(response?.todos || []);
          console.log('✅ Successfully loaded todos:', response);
        } catch (err) {
          console.error('❌ Error loading todos:', err);
        }
      };
      loadTodos();
    } else {
      // Default behavior - load all todos
      const loadTodos = async () => {
        try {
          const response = await listServices.getTodos();
          setTodos(response.todos);
          console.log('✅ Successfully loaded todos:', response);
        } catch (err) {
          console.error('❌ Error loading todos:', err);
        }
      };
      loadTodos();
    }
  }, [loadFunction]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-sm text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-sm text-red-500">{error}</div>
      </div>
    );
  }

  if (displayTodos.length === 0) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-sm text-muted-foreground">{emptyMessage}</div>
      </div>
    );
  }

  return (
    <div className="">
      <div className="flex flex-col gap-4">
        {displayTodos.map((todo) => (
          <TodoCard
            key={todo.id}
            id={todo.id}
            title={todo.title}
            completed={todo.completed}
            priority={todo.priority}
            date={todo.date}
            onRefresh={onRefresh}
          />
        ))}
      </div>
    </div>
  );
};

export default TodoCardList;
