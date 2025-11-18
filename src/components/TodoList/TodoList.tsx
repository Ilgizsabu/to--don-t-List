import type {FC} from 'react';
import { cnTodoList } from '../Title/Title.classname';

type TodoItem = {
  key: number;
  title: string;
  desc?: string;
  image?: string;
  done: boolean;
  createdAt?: string;
};

type Props = {
  list: TodoItem[];
  onDone: (key: number) => void;
  onDel: (key: number) => void;
};

const TodoList: FC<Props> = ({ list, onDone, onDel }: Props) => {
  return (
    <section className={cnTodoList()}>
      <h1>Deals</h1>
      <table className='table is-hoverable is-fullwidth'>
        <tbody>
          {list.map((item: TodoItem) => (
            <tr key={item.key}>
              <td>
              {item.done && <del>{item.title}</del>}
              {!item.done && item.title}
              </td>
              <td>
                <button
                  className='button is-success'
                  title='Done'
                  disabled={item.done}
                  onClick={() => onDone(item.key)}
                >
                  &#9745;
                </button>
              </td>
              <td>
                <button
                  className='button is-danger'
                  title='Delete'
                  onClick={ () => onDel(item.key) }
                >
                  &#9746;
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export { TodoList };