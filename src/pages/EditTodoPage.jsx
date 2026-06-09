import { useEffect } from 'react';
import TodoEdit from '../components/TodoEdit';
export default function EditTodoPage() {
  useEffect(() => {
    document.title = 'แก้ไขข้อมูล';
  }, []);
  return <TodoEdit />;
}
