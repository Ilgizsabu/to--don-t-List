import { useState, type FormEvent } from "react";
import { useFetcher } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const fetcher = useFetcher();

  const handleFormSubmit = (evt: FormEvent<HTMLElement>)  => {
    evt.preventDefault();
    fetcher.submit({ email, password },
                    {action: '/login', method: "post" });
  };

  const handlFormReset = () => {
    setEmail("");
    setPassword("");
  };
  return (
    <section>
      <h1>Login</h1>
      <form onSubmit={handleFormSubmit} onReset={handlFormReset}>
        <div className="field">
          <label className="label">Email:</label>
          <div className="contriol">
            <input className="input" type="email" value={email}
              onChange={e => setEmail(e.target.value)} />
          </div>
        </div>
        <div className="field">
          <label className="label">Password:</label>
          <div className="contriol">
            <input className="input" type="password" value={password}
              onChange={e => setPassword(e.target.value)} />
          </div>
        </div>
        <div className="field is-grouped is-grouped-right">
          <div className="control">
            <input type="reset" className="button is-warning is-light" value='Reset'/>
          </div>
          <div className="control">
            <input type="submit" className="button is-primary" value="Login"/>
          </div>
        </div>
      </form>
    </section>
  );
};

export { Login };