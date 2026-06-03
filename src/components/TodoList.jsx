import { getTodos } from '../api/todo';
import TodoItem from './TodoItem';
import { useTodo } from '../hooks/useTodo';

getTodos().then((data) => console.log(data));

export default function TodoList() {
  const { data: todos, isLoading, isError } = useTodo();
  if (isLoading)
    return <p className=' text-center text-green-400'>loading...</p>;
  if (isError)
    return <p className=' text-center text-red-400'>something went wrong</p>;
  if (todos.lengh === 0) return <p>not found to do</p>;
  console.log('data', todos);

  return (
    <div>
      <ul className='flex flex-col gap-2'>
        {todos?.map((d) => (
          <TodoItem
            key={d.id}
            id={d.id}
            title={d.title}
            content={d.content}
            completed={d.completed}
          />
        ))}
      </ul>
    </div>
  );
}
