import { Link } from 'react-router';
import { useDeleteTodo } from '../hooks/useTodo';

export default function TodoItem({ id, title, content, completed }) {
  // const isCompleted = completed ? 'text-red-600 line-through' : '';
  const deleteCompleted = useDeleteTodo();
  return (
    <li className=' flex justify-between items-center bg-gray-400 py-3 px-3 rounded-2xl'>
      <div className=' flex items-center gap-3'>
        <span className={completed ? 'text-red-500 line-through' : undefined}>
          {title}
        </span>
        <div>{content}</div>
      </div>

      <div className=' space-x-2'>
        <Link
          to={`/edit/${id}`}
          // className=' text-amber-50 hover:bg-blue-500 bg-blue-700 p-1'
        >
          🖊
        </Link>
        <button
          // className=' text-red-600 hover:text-red-700'
          onClick={() => deleteCompleted.mutate(id)}
        >
          🗑️
        </button>
      </div>
    </li>
  );
}
