import TodoList from '../components/TodoList';
import { useEffect } from 'react';
export default function HomePage() {
  useEffect(() => {
    document.title = 'หน้าแรก';
  }, []);
  return <TodoList />;
}
