import React, { useEffect, useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/tabs';
import listServices from '@/services/services';
import type { TodosProps } from '@/types/todo';
import TodoCardList from '../todo/todo-card-list';
import { format } from 'date-fns';
import Search from './search';
import Priority from './filter';
import { Button } from '../ui/button';
import AddTodo from '../todo/todo-add';

import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '@/redux/store';
import {
  setActiveTab,
  setSearchTerm,
  setPriorityFilter,
} from '@/redux/filterSlice';

type PriorityLevel = 'LOW' | 'MEDIUM' | 'HIGH';

const FilterTabs: React.FC = () => {
  // const [activeTab, setActiveTab] = useState<string>('today');
  // const [searchTerm, setSearchTerm] = useState<string>('');
  // const [priorityFilter, setPriorityFilter] = useState<PriorityLevel>('LOW');

  const dispatch = useDispatch();
  const { activeTab, searchTerm, priorityFilter } = useSelector(
    (state: RootState) => state.filter
  );

  const [completedTodos, setCompletedTodos] = useState<TodosProps[]>([]);
  const [upcomingTodos, setUpcomingTodos] = useState<TodosProps[]>([]);
  const [todayTodos, setTodayTodos] = useState<TodosProps[]>([]);
  const [isAddTodoOpen, setIsAddTodoOpen] = useState<boolean>(false);

  // Default todo object for new todo creation
  const defaultTodo: TodosProps = {
    id: '',
    title: '',
    completed: false,
    priority: 'LOW',
    date: new Date().toISOString().split('T')[0],
  };

  const getCurrentDate = () => {
    const today = new Date().toISOString().split('T')[0];
    return today;
  };
  const getTomorrowDate = () => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  // Filter todos based on search term and priority
  const filterTodos = (
    todos: TodosProps[],
    searchTerm: string,
    priorityFilter: PriorityLevel
  ): TodosProps[] => {
    let filteredTodos = todos;

    // Apply search filter
    if (searchTerm.trim()) {
      filteredTodos = filteredTodos.filter(
        (todo) =>
          todo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          todo.priority?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply priority filter
    if (priorityFilter !== 'LOW') {
      filteredTodos = filteredTodos.filter(
        (todo) => todo.priority === priorityFilter
      );
    }

    return filteredTodos;
  };

  const loadTodayTodos = async () => {
    try {
      const todayDate = getCurrentDate();
      const response = await listServices.getTodosToday(todayDate, 1);

      setTodayTodos(response?.todos || []);
      console.log(todayDate);
      console.log('✅ Successfully loaded today todos:', response?.todos);
    } catch (error) {
      console.error('❌ Error loading today todos:', error);
      setTodayTodos([]);
    }
  };

  const loadUpcomingTodos = async () => {
    try {
      const tomorrowDate = getTomorrowDate();
      const response = await listServices.getTodosUpcoming(tomorrowDate, 1);

      setUpcomingTodos(response?.todos || []);
      console.log('✅ Successfully loaded upcoming todos:', response?.todos);
    } catch (error) {
      console.error('❌ Error loading upcoming todos:', error);
      setUpcomingTodos([]);
    }
  };

  const loadCompletedTodos = async () => {
    try {
      const response = await listServices.getCompletedTodos(1);
      const completedTodos =
        response?.todos?.filter((todo: TodosProps) => todo.completed) || [];
      setCompletedTodos(completedTodos);
      console.log('✅ Successfully loaded completed todos:', completedTodos);
    } catch (error) {
      console.error('❌ Error loading completed todos:', error);
      setCompletedTodos([]);
    }
  };

  const refreshCurrentTab = () => {
    if (activeTab === 'today') {
      loadTodayTodos();
    } else if (activeTab === 'upcoming') {
      loadUpcomingTodos();
    } else if (activeTab === 'completed') {
      loadCompletedTodos();
    }
  };

  useEffect(() => {
    if (activeTab === 'completed') {
      loadCompletedTodos();
    } else if (activeTab === 'upcoming') {
      loadUpcomingTodos();
    } else if (activeTab === 'today') {
      loadTodayTodos();
    }
  }, [activeTab]);

  return (
    <div className="w-full flex flex-col mt-5 gap-5">
      <div className="w-full flex flex-row gap-3">
        <div className="flex-1">
          <Search
            value={searchTerm}
            onChange={(value) => dispatch(setSearchTerm(value))}
          />
        </div>
        <Priority
          value={priorityFilter}
          onChange={(value: PriorityLevel) =>
            dispatch(setPriorityFilter(value))
          }
        />
      </div>
      <Tabs
        defaultValue={activeTab}
        onValueChange={(value) => {
          dispatch(setActiveTab(value as 'today' | 'upcoming' | 'completed'));
        }}
        className="w-full "
      >
        <TabsList className="grid w-full grid-cols-3 p-2 h-auto">
          <TabsTrigger value="today">Today</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>

        <TabsContent value="today">
          <div className="w-full my-5 flex flex-col gap-1 items-start ">
            <div className="flex flex-col gap-1 items-start ">
              <div className="flex flex-row gap-2">
                <div className="text-2xl font-bold text-black dark:text-white">
                  Today
                </div>
                <div className="flex justify-center items-center rounded-2xl bg-neutral-300 dark:bg-neutral-500 text-xs font-semibold text-black dark:text-white px-3 py-0.5  ">
                  {filterTodos(todayTodos, searchTerm, priorityFilter).length}{' '}
                  Item
                </div>
              </div>
              <div className="text-sm text-neutral-400">
                {format(new Date(), 'MMM dd yyyy')}
              </div>
            </div>
          </div>

          <TodoCardList
            todos={filterTodos(todayTodos, searchTerm, priorityFilter)}
            emptyMessage="Nothing to do yet!"
            onRefresh={refreshCurrentTab}
          />
          <Button
            className="w-[300px] h-12 mt-5"
            onClick={() => setIsAddTodoOpen(true)}
          >
            Add New Task
          </Button>
          <AddTodo
            open={isAddTodoOpen}
            onOpenChange={setIsAddTodoOpen}
            todo={defaultTodo}
            onSuccess={refreshCurrentTab}
          />
        </TabsContent>

        <TabsContent value="upcoming">
          <div className="my-5 flex flex-col gap-1 items-start ">
            <div className="flex flex-row gap-2">
              <div className="text-2xl font-bold text-black dark:text-white">
                Upcoming
              </div>
              <div className="flex justify-center items-center rounded-2xl bg-neutral-300 dark:bg-neutral-500 text-xs font-semibold text-black dark:text-white px-3 py-0.5  ">
                {filterTodos(upcomingTodos, searchTerm, priorityFilter).length}{' '}
                Item
              </div>
            </div>
            <div className="text-sm text-neutral-400">
              {format(new Date(), 'MMM dd yyyy')}
            </div>
          </div>
          <TodoCardList
            todos={filterTodos(upcomingTodos, searchTerm, priorityFilter)}
            emptyMessage="No upcoming todos"
            onRefresh={refreshCurrentTab}
          />
        </TabsContent>

        <TabsContent value="completed">
          <div className="my-5 flex flex-col gap-1 items-start ">
            <div className="flex flex-row gap-2">
              <div className="text-2xl font-bold text-black dark:text-white">
                Completed
              </div>
              <div className="flex justify-center items-center rounded-2xl bg-neutral-300 dark:bg-neutral-500 text-xs font-semibold text-black dark:text-white px-3 py-0.5  ">
                {filterTodos(completedTodos, searchTerm, priorityFilter).length}{' '}
                Item
              </div>
            </div>
          </div>
          <TodoCardList
            todos={filterTodos(completedTodos, searchTerm, priorityFilter)}
            emptyMessage="No completed todos"
            onRefresh={refreshCurrentTab}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default FilterTabs;
