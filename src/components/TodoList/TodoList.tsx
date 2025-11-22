import { cnTodoList } from '../Title/Title.classname';
import { useLoaderData, Link, useSubmit } from 'react-router-dom';

type TodoItem = { // тип данных для элемента списка дел
  key: number;
  title: string;
  desc?: string;
  image?: string;
  done: boolean;
  createdAt?: string;
};

const TodoList = () => {
  const list = useLoaderData() as TodoItem[]; // получение данных списка дел из загрузчика маршрута
  const submit = useSubmit();

  const handleDoneClick = (key: number) => { // обработчик клика по кнопке "Выполнено"
    submit(null, { action: `/${key}`, method: 'patch' });
  };

  const handleDelClick = (key: number) => { // обработчик клика по кнопке "Удалить"
    submit(null, { action: `/${key}`, method: 'delete' });
  }

  return (
    <section className={cnTodoList()}>
      <h1>Deals</h1>
      <table className='table is-hoverable is-fullwidth'>
        <tbody>
          {list.map(item => (
            <tr key={item.key}>
              <td>
              <Link to={`/${item.key}`}>
                {item.done && <del>{item.title}</del>}
                {!item.done && item.title}
              </Link>
              </td>
              <td>
                <button className='button is-success' title='Done' disabled={item.done}
                  onClick={() => {handleDoneClick(item.key)}}> &#9745;
                </button>
              </td>
              <td>
                <button className='button is-danger' title='Delete'
                  onClick={ () => {handleDelClick(item.key)}}> &#9746;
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