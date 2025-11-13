const date1 = new Date(2024, 6, 18, 10, 24);
const date2 = new Date(2024, 6, 19, 14, 47);

const todos = [
  {
    title: 'Learn React',
    desc: 'As soon as!',
    image: '',
    done: true,
    createdAt: date1.toLocaleString(),
    key: date1.getTime()
  },
  {
    title: 'It will write to ferst React-app',
    desc: 'Notes my deals',
    image: '',
    done: false,
    createdAt: date2.toLocaleString(),
    key: date2.getTime()
  }
];

type TodoItem = {
  key: number;
  title: string;
  desc?: string;
  image?: string;
  done: boolean;
  createdAt?: string;
};

export { todos };
export {type TodoItem };