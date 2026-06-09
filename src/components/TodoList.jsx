import { useState } from 'react';
import TodoItem from './TodoItem';
import { useTodo } from '../hooks/useTodo';
import { NavLink } from 'react-router';

export default function TodoList() {
  const { data: todos, isLoading, isError } = useTodo();
  const [search, setSearch] = useState('');

  if (isLoading)
    return (
      <div className=' flex flex-col items-center justify-center min-h-screen'>
        <p className='text-center text-blue-800 text-5xl'>loading...</p>
      </div>
    );
  if (isError)
    return <p className='text-center text-red-400'>something went wrong</p>;
  if (todos.length === 0) return <p>not found to do</p>;

  const filteredTodos = todos.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.content.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className='px-80 py-5'>
      <div className=' bg-blue-800 rounded-t-xl text-5xl h-20 flex items-center pl-10 text-amber-50'>
        เว็บของอั้ม
      </div>
      <div className=' flex justify-end pb-2 pt-2'>
        <button className=' bg-blue-800 rounded-lg px-5 py-2 text-2xl text-amber-50'>
          <NavLink to='/create'>+ create</NavLink>
        </button>
      </div>
      <input
        type='text'
        placeholder='ค้นหา...'
        className='outline-none border rounded-lg px-3 py-1.5 w-full mb-4'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul className='grid grid-cols-2 gap-4'>
        {filteredTodos.map((d) => (
          <TodoItem
            key={d.id}
            id={d.id}
            title={d.title}
            content={d.content}
            createdAt={d.createdAt}
            updatedAt={d.updatedAt}
            completed={d.completed}
          />
        ))}
      </ul>
    </div>
  );
}
