import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useCreateTodo } from '../hooks/useTodo';
export default function TodoForm() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const create = useCreateTodo();
  const navigate = useNavigate();
  const handdleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === '' || content.trim() === '') return;
    create.mutate({ title, content });
    navigate('/');
    console.log(title);
    console.log(content);
  };
  return (
    <div>
      <form
        className=' border rounded-lg p-4 flex flex-col gap-4'
        onSubmit={handdleSubmit}
      >
        <input
          placeholder='ใส่หัวข้อ'
          type='text'
          className=' outline-none border rounded-lg px-3 py-1.5'
          onChange={(e) => setTitle(e.target.value)}
          value={title}
        />
        <input
          placeholder='ใส่รายละเอียด'
          type='text'
          className=' outline-none border rounded-lg px-3 py-1.5'
          onChange={(e) => setContent(e.target.value)}
          value={content}
        />
        <div className=' flex gap-3'>
          <button
            className=' border py-2 rounded-lg bg-blue-400 px-4 w-full disabled:opacity-50'
            disabled={title.trim() === ''}
          >
            save
          </button>
          <Link
            to='/'
            className=' border py-2 rounded-lg bg-blue-400 px-4 w-full'
          >
            cancle
          </Link>
        </div>
      </form>
    </div>
  );
}
