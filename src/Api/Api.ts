import { redirect } from "react-router-dom";
import { initialTodos } from "../components/Todos/Todos";
import type  { LoaderFunctionArgs, ActionFunctionArgs } from "react-router-dom";

const getTodos = (): typeof initialTodos => {
  return initialTodos;
}

const addTodo = async ({ request }: ActionFunctionArgs) => {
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

type Todo = {
  key: number;
  title: string;
};

const getTodo = ({ params }: LoaderFunctionArgs): Todo | undefined => {
  const key = Number(params.key);
  const todo = initialTodos.find(current => current.key === key);
  return todo;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const actTodo = ({ params, request: _request }: ActionFunctionArgs ) => {
  const key = Number(params.key);
  const todo = initialTodos.findIndex(current => current.key === key);
    if (todo === -1) {
      throw new Error('Todo not found');
    }
}

export { getTodos };
export { addTodo };
export { getTodo };
export { actTodo };