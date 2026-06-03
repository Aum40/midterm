import { NavLink } from 'react-router';
export default function Header() {
  return (
    <header className=' bg-blue-600 px-4 py-2 flex justify-end items-center'>
      <nav className=' flex gap-2 text-amber-50'>
        <NavLink
          to='/'
          className={({ isActive }) =>
            isActive ? ' text-black rounded-2xl p-2 bg-amber-300' : ''
          }
        >
          List
        </NavLink>
        <NavLink
          to='/create'
          className={({ isActive }) =>
            isActive ? ' text-black rounded-2xl p-2 bg-amber-300' : ''
          }
        >
          Create
        </NavLink>
      </nav>
    </header>
  );
}
