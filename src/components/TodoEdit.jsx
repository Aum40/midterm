import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { useUpdateTodo } from '../hooks/useTodo';
import { useQuery } from '@tanstack/react-query';
import { getTodos } from '../api/todo';
function EditFormContent({ todo }) {
  const [title, setTitle] = useState(todo.title);
  const [content, setContent] = useState(todo.content ?? '');
  const update = useUpdateTodo();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === '') return;
    update.mutate(
      { id: todo.id, title, content },
      { onSuccess: () => navigate('/') },
    );
  };
  return (
    <div className='flex justify-center py-40'>
      <div className=' className=border-gray-300 rounded-2xl shadow-2xl w-150'>
        <div className=' bg-blue-800 rounded-t-xl py-5 text-4xl text-amber-50'>
          <p className=' pl-4'>แก้ไขข้อมูล</p>
        </div>
        <form className=' p-4 flex flex-col gap-4' onSubmit={handleSubmit}>
          <input
            type='text'
            className='outline-none border rounded-lg px-3 py-1.5'
            onChange={(e) => setTitle(e.target.value)}
            value={title}
            disabled={update.isPending}
          />
          <textarea
            className='outline-none border rounded-lg px-3 py-1.5 resize-none'
            rows={4}
            onChange={(e) => setContent(e.target.value)}
            value={content}
            disabled={update.isPending}
          />
          <div className='flex gap-3'>
            <button
              className=' py-2 rounded-lg bg-blue-800 text-amber-50 px-4 w-full disabled:opacity-50'
              disabled={title.trim() === '' || update.isPending}
            >
              {update.isPending ? 'กำลังบันทึก...' : 'Update'}
            </button>

            <Link
              to='/'
              className=' py-2 rounded-lg bg-blue-800 text-amber-50 px-4 w-full disabled:opacity-50 text-center'
              onClick={(e) => update.isPending && e.preventDefault()}
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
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
    <div>
      <EditFormContent todo={todo} />
    </div>
  );
}
