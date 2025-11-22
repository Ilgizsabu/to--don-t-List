import { useEffect, useState, type FormEvent } from "react";
import { useFetcher } from "react-router-dom";

const Register = () => {
  const fetcher = useFetcher();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState('');
  const [errorEmail, setErrorEmail] = useState<string | undefined>();
  const [errorPassword, setErrorPassword] = useState<string | undefined>();
  const [errorPasswordConfirm, setErrorPasswordConfirm] = useState<string | undefined>();

  const resetErrorMessages = () => {
    setErrorEmail(undefined);
    setErrorPassword(undefined);
    setErrorPasswordConfirm(undefined);
  };

  useEffect(() => {
    if (typeof fetcher.data !== 'string') return;
    resetErrorMessages();

    if (fetcher.data === 'auth/email-already-in-use') {
      setErrorEmail('Email is already in use. Please use a different email.');
    } else if (fetcher.data === 'auth/weak-password') {
      setErrorPassword('Password is too weak.');
      setErrorPasswordConfirm('Password is too weak.');
    }
  }, [fetcher.data]);


  const validate = () => {
    resetErrorMessages();
    if (!email.includes('@')) {
      setErrorEmail('Invalid email address.');
      return false;
    }
    if (password.length < 6) {
      setErrorPassword('Password must be at least 6 characters long.');
      return false;
    }
    if (password !== passwordConfirm) {
      setErrorPasswordConfirm('Passwords do not match.');
      return false;
    }
    return true;
  };

  const handleFormSubmit = (evt: FormEvent<HTMLFormElement>)  => {
    evt.preventDefault();
    if (validate())
      fetcher.submit({ email, password },
                    {action: '/register', method: "post" });
  };

  const handlFormReset = () => {
    setEmail('');
    setPassword('');
    setPasswordConfirm('');
  };

  return (
    <section>
      <h1>Register</h1>
      <form onSubmit={handleFormSubmit} onReset={handlFormReset}>
        <div className="field">
          <label className="label">Email:</label>
          <div className="contriol">
            <input className="input" type="email" value={email}
              onChange={e => setEmail(e.target.value)} />
          </div>
          {errorEmail && <p className="help is-danger">{errorEmail}</p>}
        </div>
        <div className="field">
          <label className="label">Password:</label>
          <div className="contriol">
            <input className="input" type="password" value={password}
              onChange={e => setPassword(e.target.value)} />
          </div>
          {errorPassword && <p className="help is-danger">{errorPassword}</p>}
        </div>
        <div className="field">
          <label className="label">Confirm Password:</label>
          <div className="contriol">
            <input className="input" type="password" value={passwordConfirm}
              onChange={e => setPasswordConfirm(e.target.value)} />
          </div>
          {errorPasswordConfirm && <p className="help is-danger">{errorPasswordConfirm}</p>}
        </div>
        <div className="field is-grouped is-grouped-right">
          <div className="control">
            <input type="reset" className="button is-warning is-light" value='Reset'/>
          </div>
          <div className="control">
            <input type="submit" className="button is-primary" value="Register"/>
          </div>
        </div>
      </form>
    </section>
  );
}

export { Register };
