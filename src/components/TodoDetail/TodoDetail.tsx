import { useLoaderData } from "react-router-dom";

const TodoDetail = () => { // компонент для отображения деталей конкретного дела
  const todo = useLoaderData(); // получение данных дела из загрузчика маршрута
  return (
    <section>
      {todo.done &&
        <p className="has-text-success">
          Ready
        </p>
      }
      <h1>{todo.title}</h1>
      <p>{todo.createdAt}</p>
      {todo.desc && <p>{todo.desc}</p>}
      {todo.image && <p><img src={todo.image} alt={todo.title}/> </p>}
    </section>
  );
}

export { TodoDetail };