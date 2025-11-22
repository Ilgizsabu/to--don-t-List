import { redirect } from "react-router-dom";
import type  { LoaderFunctionArgs, ActionFunctionArgs } from "react-router-dom";
import { getAuth, createUserWithEmailAndPassword, onAuthStateChanged, type User,
  signInWithEmailAndPassword, signOut } from "firebase/auth";
import { firebaseApp } from "../firebase/firebase.tsx";
import { FirebaseError } from "firebase/app";
import { getDatabase, ref, push, set, query, get, remove } from "firebase/database";

const database = getDatabase();

const getUserId = () => {
  if (auth.currentUser)
    return auth.currentUser.uid;
  else
    return window.localStorage.getItem('user-id');
}

const onlyLoggedOut = () => {
  if (getUserId())
    return redirect('/');
  else
    return null;
}

const getTodos = async () => {  // Загружает весь список дел (пока из памяти)
  const currentUserId = getUserId();
  if (!currentUserId)
    return redirect('/login');

  const r = ref(database, `users/${currentUserId}/todos`);
  const q = query(r);
  const s = await get(q);
  const res: Todo[] = [];
  s.forEach((doc) => {
    const Todo = doc.val();
    Todo.key = doc.key;
    res.push(Todo);
  });
  return res;
}

// Добавляет новое дело из данных формы и возвращает редирект на список
const addTodo = async ({ request }: ActionFunctionArgs) => {
  const currentUserId = getUserId();
  if (!currentUserId)
    return redirect('/login');

  const formData = await request.formData();
  const date = new Date();
  const newTodo = {
    title: formData.get('title') as string,
    desc: formData.get('desc') as string,
    image: formData.get('image') as string,
    done: false,
    createdAt: date.toLocaleString(),
  };
  const db = ref(database, `users/${currentUserId}/todos`)
  const r = await push(db);
  await set(r, newTodo);
  return redirect('/');
}

type Todo = {
  key: string;
  title: string;
  desc?: string;
  image?: string;
  done?: boolean;
  createdAt?: string;
};

const getTodo = async ({ params }: LoaderFunctionArgs) => {
  const currentUserId = getUserId();
  if (!currentUserId)
    return redirect('/login');

  const r = ref(database, `users/${currentUserId}/todos/${params.key}`);
  const q = query(r);
  const s = await get(q);
  if (!s.exists())
    throw new Error();
  return { key: params.key ?? '', ...s.val() as Omit<Todo, 'key'> };
}

const actTodo = async ({ params, request }: ActionFunctionArgs ) => {
  const currentUserId = getUserId();
  if (!currentUserId)
    return redirect('/login');

  if (request.method === 'PATCH') {
    const r = ref(database, `users/${currentUserId}/todos/${params.key}/done`);
    await set(r, true);
  } else {
    const r = ref(database, `users/${currentUserId}/todos/${params.key}`);
    await remove(r);
  }
  return redirect('/');
}

const auth = getAuth(firebaseApp);

// Регистрирует пользователя через Firebase Auth по данным формы
const register = async ( { request }: ActionFunctionArgs ) => {
  const fd = await request.formData();
  try {
    const cr = await createUserWithEmailAndPassword(
      auth,
      fd.get('email') as string,
      fd.get('password') as string
    );
    window.localStorage.setItem('user-id', cr.user.uid);
    return redirect('/');
  }

  catch (err: unknown) {
    if (err instanceof FirebaseError) {
      return err.code;
    }
    throw err;
  }
}

// Подписывает слушатель на изменение состояния аутентификации
const setStateChangeHandler = (func: (user: User | null) => void) => {
  return onAuthStateChanged(auth, func);
}

const login = async ({ request }: ActionFunctionArgs) => {
  const fd = await request.formData();
  try {
    const cr = await signInWithEmailAndPassword(
      auth,
      fd.get('email') as string,
      fd.get('password') as string
    );
    window.localStorage.setItem('user-id', cr.user.uid);
    return redirect('/');
  }
  catch(err: unknown) {
    if (err instanceof FirebaseError) {
      return err.code
    }
    throw err;
  }
}

const logout = async () => {
  await signOut(auth);
  window.localStorage.removeItem('user-id');
  return redirect('/login');
}

export { register };
export { getTodos };
export { addTodo };
export { getTodo };
export { actTodo };
export { setStateChangeHandler };
export { login };
export { logout };
export { onlyLoggedOut };
