import React, { useState, useEffect, useRef } from 'react';
import type { TodosProps } from '@/types/todo';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '../ui/badge';
import { Edit2, Loader2, MoreHorizontal, Trash2 } from 'lucide-react';
import { useTheme } from '../../context/theme-context';
import listServices from '@/services/services';
import UpdateTodo from './todo-update';
import { toast } from 'sonner';

const TodoCard: React.FC<TodosProps & { onRefresh?: () => void }> = ({
  id,
  title,
  completed,
  priority,
  date,
  onRefresh,
}) => {
  const [isComplete, setIsComplete] = useState(completed);
  const [moreClick, setMoreClick] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const moreMenuRef = useRef<HTMLDivElement>(null);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const {} = useTheme();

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
    if (isUpdating) return; // Prevent multiple simultaneous updates

    try {
      setIsUpdating(true);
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
      setIsComplete(!checked); // Revert on error
      toast.error(`Failed to update todo "${title}". Please try again.`);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleEdit = () => {
    setMoreClick(false);
    setIsEditDialogOpen(true);
  };

  const handleDelete = async () => {
    if (isDeleting) return;

    try {
      setIsDeleting(true);
      setMoreClick(false);

      await listServices.deleteTodo(id);
      toast.success(`Todo "${title}" deleted successfully!`, {
        style: {
          background: '#065f46',
          color: '#ffffff',
        },
      });

      if (onRefresh) {
        onRefresh();
      }
    } catch (error) {
      console.error('Error deleting todo:', error);
      toast.error(`Failed to delete todo "${title}". Please try again.`);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div
      className={`bg-neutral-50 dark:bg-neutral-950 border border-neutral-800 dark:border-neutral-900 rounded-2xl transition-opacity duration-200 ${
        isDeleting ? 'opacity-50 pointer-events-none' : ''
      }`}
    >
      <div key={id} className="flex flex-row items-center justify-between p-3">
        {isComplete ? (
          <div className="h-full flex items-center justify-start gap-[19px]">
            <div className="flex justify-center items-center relative">
              {isUpdating ? (
                <div className="w-6 h-6 flex items-center justify-center">
                  <Loader2 className="w-4 h-4 animate-spin text-neutral-400" />
                </div>
              ) : (
                <Checkbox
                  id={id}
                  checked={isComplete}
                  onCheckedChange={handleCheckboxChange}
                  className="w-6 h-6"
                  disabled={isUpdating || isDeleting}
                />
              )}
            </div>
            <div className="flex flex-col gap">
              <div className="text-md font-semibold text-neutral-400 flex justify-start items-center line-through">
                {title}
                {isUpdating && (
                  <Loader2 className="w-3 h-3 animate-spin ml-2 text-neutral-400" />
                )}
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
            <div className="flex justify-center items-center relative">
              {isUpdating ? (
                <div className="w-6 h-6 flex items-center justify-center">
                  <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                </div>
              ) : (
                <Checkbox
                  id={id}
                  checked={isComplete}
                  onCheckedChange={handleCheckboxChange}
                  className="w-6 h-6"
                  disabled={isUpdating || isDeleting}
                />
              )}
            </div>
            <div className="flex flex-col gap">
              <div className="text-md font-semibold text-black dark:text-neutral-50 flex justify-start items-center">
                {title}
                {isUpdating && (
                  <Loader2 className="w-3 h-3 animate-spin ml-2 text-blue-500" />
                )}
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
            {isDeleting ? (
              <Loader2 className="w-5 h-5 animate-spin text-red-500" />
            ) : (
              <MoreHorizontal
                onClick={() => !isUpdating && setMoreClick(!moreClick)}
                className={`w-5 h-5 text-black hover:text-gray-600 dark:text-white dark:hover:text-white/80 cursor-pointer ${
                  isUpdating ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              />
            )}
          </div>
          <div className="relative">
            {moreClick && !isUpdating && !isDeleting && (
              <div className="absolute right-0 top-0">
                <div className="w-[200px] bg-white dark:bg-neutral-950 border border-neutral-900 rounded-lg p-2 gap-2 flex flex-col items-start justify-center">
                  <div className="w-full h-full p-2 flex items-start hover:bg-gray-200 dark:hover:bg-gray-800 rounded-2xl">
                    <button
                      onClick={handleEdit}
                      disabled={isUpdating || isDeleting}
                      className="w-full h-full p-2 flex items-center gap-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-2xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Edit2 className="w-4 h-4" />
                      <div className="text-md text-black dark:text-white">
                        Edit
                      </div>
                    </button>
                  </div>
                  <div className="w-full h-full p-2 flex items-start hover:bg-gray-200 dark:hover:bg-gray-800 rounded-2xl">
                    <button
                      onClick={handleDelete}
                      disabled={isUpdating || isDeleting}
                      className="w-full h-full p-2 flex items-center gap-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-2xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isDeleting ? (
                        <Loader2 className="w-4 h-4 animate-spin text-red-400" />
                      ) : (
                        <Trash2 className="w-4 h-4 text-red-400" />
                      )}
                      <div className="text-md text-red-400">
                        {isDeleting ? 'Deleting...' : 'Delete'}
                      </div>
                    </button>
                  </div>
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
          onSuccess={onRefresh}
        />
      )}
    </div>
  );
};

export default TodoCard;
