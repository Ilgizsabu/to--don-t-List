import type { FC, MouseEvent } from 'react';
import { useState, useEffect } from 'react';
import { cnContainer } from '../Title/Title.classname.ts';
import { Outlet, NavLink } from 'react-router-dom';
import { setStateChangeHandler } from '../../Api/Api.ts';
import type { User } from 'firebase/auth';

const App: FC = () => {
  const [showMenu, setShowMenu] = useState(false); // состояние для отображения/скрытия меню

  const handleBurgerClick = (evt: MouseEvent<HTMLElement>) => { // обработчик клика по бургер-меню
    evt.preventDefault();
    setShowMenu(!showMenu);
  };

  const [user, setUser] = useState<User | null>(null); // состояние для хранения информации о пользователе

  const authStateChanged = (authUser: User | null) => { // callback для отслеживания состояния аутентификации
    setUser(authUser);
  };

  useEffect(() => {
    const unsubscribe = setStateChangeHandler(authStateChanged); // подписка на изменения состояния аутентификации
    return () => {
      unsubscribe();
    };
  }, []); // пустой массив зависимостей, чтобы эффект выполнился только один раз при монтировании компонента

  return (
    <div className={cnContainer()}>
      <nav className={cnContainer('navbar is-light')}>
        <div className='navbar-brand'>
          <NavLink
            to='/'
            className={({ isActive }) =>
              'navbar-item is-uppercase' + (isActive ? ' is-active' : '')
            }
          >
            {user ? `Welcome, ${user.email}` : 'Todos'}
          </NavLink>
          <a href='/'
            className={showMenu ? 'navbar-burger is-active' : 'navbar-burger'}
            onClick={handleBurgerClick}
          >
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </a>
        </div>
        <div className={showMenu ? 'navbar-menu is-active' : 'navbar-menu'}
          onClick={handleBurgerClick}
        >
          <div className='navbar-start'>
            {user && (
            <NavLink to='/add' className={({ isActive }) => 'navbar-item' + (isActive ? ' is-active' : '')}>
              Add case
            </NavLink>
            )}
            {!user && (
            <NavLink to='/login' className={({ isActive }) => 'navbar-item' + (isActive ? ' is-active' : '')}>
              Login
            </NavLink>
            )}
            {!user && (
            <NavLink to='/register' className={({ isActive }) => 'navbar-item' + (isActive ? ' is-active' : '')}>
              Register
            </NavLink>
            )}
          </div>
          {user && (
            <div className='navbar-end'>
              <NavLink to='/logout' className='navbar-item'>
                End
              </NavLink>
            </div>
          )}
        </div>
      </nav>
      <main className='content px-6 py-6'>
        <Outlet />
      </main>
    </div>
  );
}

export { App };
