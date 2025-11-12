import type {FC} from 'react';
import { TodoList } from '../TodoList/TodoList.tsx';
import { todos } from '../todos/todos.ts';

const App: FC = () => {
  return (
    <div className='container'>
      <nav className='navbar is-light'>
        <div className='navbar-brand'>
          <span className='navbar-item is-uppercase'>
            Todos
          </span>
        </div>
      </nav>
      <main className='content px-6 py-6'>
        <TodoList list={todos}/>
      </main>
    </div>
  );
}

export { App };