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
    create.mutate({ title, content }, { onSuccess: () => navigate('/') });
  };
  return (
    <div className='flex justify-center py-40'>
      <div className='border-gray-300 rounded-2xl shadow-2xl w-150'>
        <div className=' bg-blue-800 rounded-t-xl py-5 text-4xl text-amber-50'>
          <p className=' pl-4'>สร้างข้อมูลใหม่</p>
        </div>
        <form className=' flex flex-col p-4 gap-4' onSubmit={handdleSubmit}>
          <input
            placeholder='ใส่หัวข้อ'
            type='text'
            className=' outline-none border rounded-lg px-3 py-1.5'
            onChange={(e) => setTitle(e.target.value)}
            value={title}
            disabled={create.isPending}
          />
          <textarea
            placeholder='ใส่รายละเอียด'
            type='text'
            className=' outline-none border rounded-lg px-3 py-1.5'
            onChange={(e) => setContent(e.target.value)}
            value={content}
            disabled={create.isPending}
          />
          <div className=' flex gap-3'>
            <button
              className='py-2 rounded-lg bg-blue-800 text-amber-50 px-4 w-full disabled:opacity-50'
              disabled={title.trim() === '' || create.isPending}
            >
              {create.isPending ? 'กำลังบันทึก...' : 'create'}
            </button>
            <Link
              to='/'
              className='py-2 rounded-lg bg-blue-800 text-amber-50 px-4 w-full text-center'
            >
              cancle
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
