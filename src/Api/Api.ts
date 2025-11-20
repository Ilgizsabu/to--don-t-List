import { redirect } from "react-router-dom";
import { initialTodos } from "../components/Todos/Todos";

const getTodos = (): typeof initialTodos => {
  return initialTodos;
}

const addTodo = async ({ request }: { request: Request }) => {
  const formData = await request.formData();
  const date = new Date();
  const newTodo = {
    title: formData.get('title') as string,
    desc: formData.get('desc') as string,
    image: formData.get('image') as string,
    done: false,
    createdAt: date.toLocaleString(),
    key: date.getTime(),
  };
  initialTodos.push(newTodo);
  return redirect('/');
}

const getTodo = ({ params }) => {
  const key = Number(params.key);
  const todo = initialTodos.find(current => current.key === key);
  return todo;
}

const actTodo = ({ params, request }) => {
  const key = Number(params.key);
  const todo = initialTodos.findIndex(current => current.key === key);
    if (!todo) {
      throw new Error('Todo not found');
    }
}

export { getTodos };
export { addTodo };
export { getTodo };
export { actTodo };