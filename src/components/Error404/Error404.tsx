import { Link } from "react-router-dom";

const Error404 = () => {
  return (
    <section>
      <h1>Error 404: Page Not Found</h1>
      <p>Come back <Link to='/'>To-do list</Link></p>
    </section>
  );
}

export { Error404 };