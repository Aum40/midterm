import { useEffect } from 'react';
import TodoForm from '../components/TodoForm';

export default function CreateTodoPage() {
  useEffect(() => {
    document.title = 'สร้างข้อมูล';
  }, []);
  return <TodoForm />;
}
