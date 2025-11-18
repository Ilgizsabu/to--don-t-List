import type { FC } from 'react';
import { useState } from 'react';
import { TodoList } from '../TodoList/TodoList.tsx';
import { initialTodos } from '../Todos/Todos.ts';
import { cnContainer } from '../Title/Title.classname.ts';

const App: FC = () => {
  const [todos, setTodos] = useState(initialTodos);

  const handleDone = (key: number) => {
    const newTodos = [...todos];
    const deed = newTodos.find(current => current.key === key);
    if (deed)
        deed.done = true;
    setTodos(newTodos);
  }

  const handleDel = (key: number) => {
    const newTodos = todos.filter(current => current.key !== key);
    setTodos(newTodos);
  }

  return (
    <div className={cnContainer()}>
      <nav className={cnContainer('navbar is-light')}>
        <div className='navbar-brand'>
          <span className='navbar-item is-uppercase'>
            Todos
          </span>
        </div>
      </nav>
      <main className='content px-6 py-6'>
        <TodoList list={todos} onDone={handleDone} onDel={handleDel}/>
      </main>
    </div>
  );
}

export { App };