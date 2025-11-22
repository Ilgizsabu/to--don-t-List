import { createRoutesFromElements, createBrowserRouter, Route } from "react-router-dom";

import { App } from "../components/App/App.tsx";
import { TodoAdd } from "../components/TodoAdd/TodoAdd.tsx";
import { TodoList } from "../components/TodoList/TodoList.tsx";
import { getTodos, addTodo, getTodo, actTodo, register, login, logout, onlyLoggedOut } from "../Api/Api.ts";
import { TodoDetail } from "../components/TodoDetail/TodoDetail.tsx";
import { Error404 } from "../components/Error404/Error404.tsx";
import { Register } from "../components/Register/Register.tsx";
import { Login } from "../components/Login/Login.tsx";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<App />}> // главный маршрут приложения
      <Route index element={<TodoList />} loader={getTodos} />
      <Route path='add' element={<TodoAdd add={() => {}} />} action={addTodo} />
      <Route path=':key' element={<TodoDetail />} loader={getTodo} action={actTodo} errorElement={<Error404 />} />
      <Route path='register' element={<Register />} action={register} loader={onlyLoggedOut}/>
      <Route path='login' element={<Login />} action={login} loader={onlyLoggedOut} />
      <Route path='logout' loader={logout} />
    </Route>
  )
);

export { router };