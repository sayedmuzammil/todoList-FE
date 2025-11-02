import React, { useEffect, useState } from 'react';
import type { TodosProps } from '@/types/todo';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { Button } from '../ui/button';
import { CalendarIcon } from 'lucide-react';
import { Calendar } from '../ui/calendar';
import { format } from 'date-fns';
import listServices from '@/services/services';
import { toast } from 'sonner';

interface AddTodoProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  todo: TodosProps;
  onSuccess?: () => void;
}

const AddTodo: React.FC<AddTodoProps> = ({
  open,
  onOpenChange,
  todo,
  onSuccess,
}) => {
  const [date, setDate] = useState<Date>(new Date(todo.date));
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [title, setTitle] = useState<string>(todo.title);
  const [priority, setPriority] = useState<any>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    setTitle(todo.title);
    setPriority(null);
    setDate(new Date(todo.date));
  }, [todo]);

  const handleEditSubmit = async () => {
    if (!title.trim()) {
      toast.error('Title is required');
      return;
    }
    if (!priority) {
      toast.error('Priority is required');
      return;
    }

    if (!date) {
      toast.error('Date is required');
      return;
    }
    setIsLoading(true);
    try {
      const newTodoData = {
        title: title.trim(),
        completed: todo.completed,
        priority,
        date: date.toISOString(),
      };

      const response = await listServices.postTodos(newTodoData);

      const newTodo: TodosProps = {
        id: response?.id || `temp-${Date.now()}`,
        title: newTodoData.title,
        completed: newTodoData.completed,
        priority: newTodoData.priority,
        date: newTodoData.date,
      };

      toast.success(`Task "${newTodo.title}" added`, {
        style: {
          background: '#065f46',
          color: '#ffffff',
        },
      });

      if (onSuccess) {
        onSuccess();
      }

      onOpenChange(false);
    } catch (error) {
      console.error('Error add todo:', error);
      toast.error('Failed to create todo. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Task</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-4">
          <div className="w-full flex flex-col justify-start items-start p-3 border rounded-2xl bg-white dark:bg-neutral-900">
            <label htmlFor="task" className="text-xs text-neutral-400">
              Enter your task
            </label>

            <textarea
              rows={3}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full text-sm text-black dark:text-white border-none outline-none focus:ring-0 "
            />
          </div>
          <div className="w-full flex flex-col justify-start items-start p-3 border rounded-2xl bg-white dark:bg-neutral-900">
            <label htmlFor="task" className="text-xs text-neutral-400 ">
              Select priority
            </label>

            <select
              id="priority"
              value={priority || ''}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full text-sm text-black dark:text-white bg-transparent border-none outline-none focus:ring-0"
            >
              <option
                value=""
                disabled
                className="bg-white dark:bg-neutral-900 text-neutral-400"
              >
                Select priority
              </option>
              <option
                value="LOW"
                className="bg-white dark:bg-neutral-900 text-black dark:text-white"
              >
                LOW
              </option>
              <option
                value="MEDIUM"
                className="bg-white dark:bg-neutral-900 text-black dark:text-white"
              >
                MEDIUM
              </option>
              <option
                value="HIGH"
                className="bg-white dark:bg-neutral-900 text-black dark:text-white"
              >
                HIGH
              </option>
            </select>
          </div>
          <div className="w-full flex flex-col justify-start items-start p-3 border rounded-2xl bg-white dark:bg-neutral-900">
            <label htmlFor="date" className="text-xs text-neutral-400 mb-2">
              Select date
            </label>

            <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal bg-transparent border-none text-black dark:text-white hover:bg-gray-50 dark:hover:bg-neutral-800"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, 'PPP') : 'Pick a date'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={(selectedDate) => {
                    if (selectedDate) {
                      setDate(selectedDate);
                      setIsCalendarOpen(false);
                    }
                  }}
                />
              </PopoverContent>
            </Popover>
          </div>
          <Button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white"
            onClick={handleEditSubmit}
            disabled={isLoading}
          >
            {isLoading ? 'Saving...' : 'Save'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddTodo;
