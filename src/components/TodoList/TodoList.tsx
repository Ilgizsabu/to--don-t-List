import type {FC} from 'react';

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
};

const TodoList: FC<Props> = ({ list }: Props) => {
  return (
    <section className="TodoList">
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
                >
                  &#9745;
                </button>
              </td>
              <td>
                <button
                  className='button is-danger'
                  title='Delete'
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