import { Link } from 'react-router';
import { useDeleteTodo } from '../hooks/useTodo';

export default function TodoItem({ id, title, content, updatedAt, completed }) {
  const deleteCompleted = useDeleteTodo();

  const handleDelete = () => {
    if (!window.confirm(`ต้องการลบ "${title}" ใช่หรือไม่?`)) return;
    deleteCompleted.mutate(id);
  };

  return (
    <li className='flex justify-between items-center py-3 px-3 border border-gray-400 rounded-2xl bg-white shadow-2xl'>
      <div className='flex flex-col gap-1'>
        <span className={completed ? 'text-red-500 line-through' : undefined}>
          {title}
        </span>
        <div>{content}</div>
        <div className=' text-xs'>
          {new Date(updatedAt).toLocaleDateString('th-TH')}
        </div>
      </div>
      <div className='space-x-2'>
        <Link to={`/edit/${id}`}>🖊</Link>
        <button onClick={handleDelete} disabled={deleteCompleted.isPending}>
          {deleteCompleted.isPending ? '⏳' : '🗑️'}
        </button>
      </div>
    </li>
  );
}
