import { apiEndpoints } from './endpoints';
import api from './api';

const getTodos = async () => {
  try {
    const response = await api.get(`${apiEndpoints.getTodos}`);

    const { data } = response;

    return data;
  } catch (error) {
    console.error('Failed to fetch todos:', error);
  }
};

const updateTodo = async (id: string, updateData: any) => {
  try {
    const endpoint = apiEndpoints.updateTodo.replace(':id', id);
    const response = await api.put(endpoint, updateData);

    console.log('✅ Successfully updated todo:', response.data);

    return response.data;
  } catch (error) {
    console.error('❌ Failed to update todo:', error);
    throw error;
  }
};

const deleteTodo = async (id: string) => {
  try {
    const endpoint = apiEndpoints.deleteTodo.replace(':id', id);
    const response = await api.delete(endpoint);

    console.log('✅ Successfully deleted todo:', response.data);

    return response.data;
  } catch (error) {
    console.error('❌ Failed to delete todo:', error);
    throw error;
  }
};

const getTodosToday = async (date: string, page: number) => {
  try {
    const startDate = `${date}T00:00:00+00:00`;
    const endDate = `${date}T23:59:59+00:00`;

    const response = await api.get(
      `${apiEndpoints.getTodos}?dateGte=${encodeURIComponent(
        startDate
      )}&dateLte=${encodeURIComponent(endDate)}&page=${page}&limit=10&order=asc`
    );

    const { data } = response;

    return data;
  } catch (error) {
    console.error('Failed to fetch todos:', error);
  }
};

const getTodosUpcoming = async (date: string, page: number) => {
  try {
    const startDate = `${date}T00:00:00+00:00`;

    const response = await api.get(
      `${apiEndpoints.getTodos}?dateGte=${encodeURIComponent(
        startDate
      )}&page=${page}&limit=10&order=asc`
    );

    const { data } = response;

    return data;
  } catch (error) {
    console.error('Failed to fetch todos:', error);
  }
};

const getCompletedTodos = async (page: number) => {
  try {
    const response = await api.get(
      `${apiEndpoints.getTodos}?completed=true&page=${page}&limit=10&sort=date&order=desc`
    );

    const { data } = response;

    return data;
  } catch (error) {
    console.error('Failed to fetch completed todos:', error);
  }
};

const postTodos = async (todoData: any) => {
  try {
    const response = await api.post(`${apiEndpoints.postTodos}`, todoData);

    console.log('✅ Successfully added todo:', response.data);

    return response.data;
  } catch (error) {
    console.error('❌ Failed to add todo:', error);
    throw error;
  }
};

const getMoreTodos = async (page: number) => {
  try {
    const response = await api.get(
      `${apiEndpoints.moreTodos}?nextCursor=0&limit=10&order=asc`
    );

    const { data } = response;

    return data;
  } catch (error) {
    console.error('Failed to fetch completed todos:', error);
  }
};

const listServices = {
  getTodos,
  updateTodo,
  deleteTodo,
  getTodosToday,
  getTodosUpcoming,
  getCompletedTodos,
  postTodos,
  getMoreTodos,
};

export default listServices;
