import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { useUpdateTodo } from '../hooks/useTodo';
import { useQuery } from '@tanstack/react-query';
import { getTodos } from '../api/todo';
function EditFormContent({ todo }) {
  const [title, setTitle] = useState(todo.title);
  const update = useUpdateTodo();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === '') return;
    update.mutate({ id: todo.id, title });
    navigate('/');
  };
  return (
    <form
      className='border rounded-lg p-4 flex flex-col gap-4'
      onSubmit={handleSubmit}
    >
      <input
        type='text'
        className='outline-none border rounded-lg px-3 py-1.5'
        onChange={(e) => setTitle(e.target.value)}
        value={title}
      />
      <div className='flex gap-3'>
        <button
          className='border py-2 rounded-lg bg-blue-400 px-4 w-full disabled:opacity-50'
          disabled={title.trim() === ''}
        >
          Update
        </button>
        <Link to='/' className='border py-2 rounded-lg bg-blue-400 px-4 w-full'>
          Cancel
        </Link>
      </div>
    </form>
  );
}
export default function EditForm() {
  const { todoId } = useParams();
  const { data: todos, isLoading } = useQuery({
    queryKey: ['todos'],
    queryFn: getTodos,
  });
  const todo = todos?.find((t) => t.id === todoId);
  if (isLoading) return <div>Loading...</div>;
  if (!todo) return <div>ไม่พบข้อมูล</div>;
  return (
    <div className='border rounded-lg p-4'>
      <EditFormContent todo={todo} />
    </div>
  );
}
