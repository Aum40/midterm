import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createTodo, DeleteTodo, getTodos, updateTodo } from '../api/todo';

export function useTodo() {
  return useQuery({
    queryKey: ['todos'],
    queryFn: getTodos,
    staleTime: Infinity,
  });
}
export function useCreateTodo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });
}

export function useDeleteTodo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: DeleteTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });
}

export function useUpdateTodo() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateTodo,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['todos'] }),
  });
}
