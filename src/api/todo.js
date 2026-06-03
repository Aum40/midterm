import { api } from './client';
export async function getTodos() {
  const { data } = await api.get(
    'users/64f094a3-048b-4089-b5cf-2a3130fc415a/notes',
  );
  return data.data.items;
}
export async function createTodo(newTodo) {
  const { data } = await api.post(
    '/users/64f094a3-048b-4089-b5cf-2a3130fc415a/notes',
    newTodo,
  );
  return data;
}

export async function DeleteTodo(id) {
  const { data } = await api.delete(
    `users/64f094a3-048b-4089-b5cf-2a3130fc415a/notes/${id}`,
  );
  return data;
}

export async function updateTodo({ id, ...body }) {
  const { data } = await api.patch(
    `users/64f094a3-048b-4089-b5cf-2a3130fc415a/notes/${id}`,
    body,
  );
  return data;
}
