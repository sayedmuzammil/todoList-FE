import React, { useState, useEffect, useRef } from 'react';
import type { TodosProps } from '@/types/todo';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '../ui/badge';
import { Edit2, MoreHorizontal, Trash2 } from 'lucide-react';
import { useTheme } from '../../context/theme-context';
import listServices from '@/services/services';
import UpdateTodo from './todo-update';
import { toast } from 'sonner';

const TodoCard: React.FC<TodosProps> = ({
  id,
  title,
  completed,
  priority,
  date,
}) => {
  const [isComplete, setIsComplete] = useState(completed);
  const [moreClick, setMoreClick] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  const { isDarkMode } = useTheme();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        moreMenuRef.current &&
        !moreMenuRef.current.contains(event.target as Node)
      ) {
        setMoreClick(false);
      }
    };

    if (moreClick) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [moreClick]);

  const handleCheckboxChange = async (checked: boolean) => {
    try {
      setIsComplete(checked);

      await listServices.updateTodo(id, {
        title,
        completed: checked,
        priority,
        date,
      });

      toast.success(
        `Todo "${title}" ${
          checked ? 'completed' : 'marked as incomplete'
        } successfully!`
      );
    } catch (error) {
      console.error('Error updating todo:', error);
      setIsComplete(!checked);
      toast.error(`Failed to update todo "${title}". Please try again.`);
    }
  };

  const handleEdit = () => {
    setMoreClick(false);
    setIsEditDialogOpen(true);
  };

  const handleDelete = async () => {
    try {
      await listServices.deleteTodo(id);
      toast.success(`Todo "${title}" deleted successfully!`);
    } catch (error) {
      console.error('Error deleting todo:', error);
      toast.error(`Failed to delete todo "${title}". Please try again.`);
    }
  };

  return (
    <div className=" bg-neutral-50 dark:bg-neutral-950 border border-neutral-800  dark:border-neutral-900 rounded-2xl">
      <div key={id} className="flex flex-row items-center justify-between p-3">
        {isComplete ? (
          <div className="h-full flex items-center justify-start gap-[19px]">
            <div className="flex justify-center items-center">
              <Checkbox
                id={id}
                checked={isComplete}
                onCheckedChange={handleCheckboxChange}
                className="w-6 h-6"
              />
            </div>
            <div className="flex flex-col gap ">
              <div className="text-md font-semibold text-neutral-400   flex justify-start items-center line-through">
                {title}
              </div>
              <div className="flex flex-row justify-start items-center gap-[26px]">
                <div className="text-sm text-neutral-400 dark:text-neutral-600">
                  {new Date(date).toDateString()}
                </div>
                <div>
                  <Badge variant={priority}> {priority} </Badge>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex items-center justify-start gap-[19px]">
            <div className="flex justify-center items-center">
              <Checkbox
                id={id}
                checked={isComplete}
                onCheckedChange={handleCheckboxChange}
                className="w-6 h-6"
              />
            </div>
            <div className="flex flex-col gap">
              <div className="text-md font-semibold text-black dark:text-neutral-50 flex justify-start items-center">
                {title}
              </div>
              <div className="flex flex-row justify-start items-center gap-[26px]">
                <div className="text-sm text-neutral-600 dark:text-neutral-400">
                  {new Date(date).toDateString()}
                </div>
                <div>
                  <Badge variant={priority}> {priority} </Badge>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={moreMenuRef}>
          <div>
            <MoreHorizontal
              onClick={() => setMoreClick(!moreClick)}
              className="w-5 h-5 text-black hover:text-gray-600 dark:text-white dark:hover:text-white/80 cursor-pointer"
            />
          </div>
          <div className="relative ">
            {moreClick && (
              <div className="absolute right-0 top-0 ">
                <div className="w-[200px] bg-white dark:bg-neutral-950  border border-neutral-900 rounded-lg p-2 gap-2 flex flex-col items-start justify-center">
                  <div className="w-full h-full p-2 flex items-start  hover:bg-gray-200 dark:hover:bg-gray-800 rounded-2xl">
                    <button
                      onClick={handleEdit}
                      className="w-full h-full p-2 flex items-center gap-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-2xl cursor-pointer"
                    >
                      <Edit2 className="w-4 h-4" />
                      <div className="text-md text-black dark:text-white">
                        Edit
                      </div>
                    </button>
                  </div>
                  <div className="w-full h-full p-2 flex items-start  hover:bg-gray-200 dark:hover:bg-gray-800 rounded-2xl">
                    <button
                      onClick={handleDelete}
                      className="w-full h-full p-2 flex items-center gap-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-2xl cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4 text-red-400" />
                      <div className="text-md text-red-400 cursor-pointer">
                        Delete
                      </div>
                    </button>
                  </div>
                  {/* <div className="w-full h-full p-2 flex items-start  hover:bg-gray-200 dark:hover:bg-gray-800 rounded-2xl">
                    <div
                      onClick={handleDelete}
                      className="text-md text-red-400 cursor-pointer"
                    >
                      Delete{' '}
                    </div>
                  </div> */}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {isEditDialogOpen && (
        <UpdateTodo
          open={isEditDialogOpen}
          onOpenChange={setIsEditDialogOpen}
          todo={{ id, title, completed, priority, date }}
        />
      )}
    </div>
  );
};

export default TodoCard;
