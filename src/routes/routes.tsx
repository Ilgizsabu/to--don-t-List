import { createRoutesFromElements, createBrowserRouter, Route } from "react-router-dom";

import { App } from "../components/App/App.tsx";
import { TodoAdd } from "../components/TodoAdd/TodoAdd.tsx";
import { TodoList } from "../components/TodoList/TodoList.tsx";
import { getTodos, addTodo, getTodo, actTodo } from "../Api/Api.ts";
import { TodoDetail } from "../components/TodoDetail/TodoDetail.tsx";
import { Error404 } from "../components/Error404/Error404.tsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />}>
      <Route index={true} element={<TodoList loader={getTodos}} />
      <Route path='add' element={<TodoAdd add={() => {}} />} action={addTodo} />
      <Route path=' :key' element={<TodoDetail />} loader={getTodo} action={actTodo} errorElement={<Error404 />} />
    </Route>
  )
);

export { router };