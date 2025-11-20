import type { FC, MouseEvent } from 'react';
import { useState } from 'react';
import { cnContainer } from '../Title/Title.classname.ts';
import { Outlet, NavLink } from 'react-router-dom';

const App: FC = () => {
  const [showMenu, setShowMenu] = useState(false);

  const handleBurgerClick = (evt: MouseEvent<HTMLElement>) => {
    evt.preventDefault();
    setShowMenu(!showMenu);
  };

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
            Todos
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
            <NavLink
              to='/add'
              className={({ isActive }) =>
                'navbar-item' + (isActive ? ' is-active' : '')
              }
            >
              Add case
            </NavLink>
          </div>
        </div>
      </nav>
      <main className='content px-6 py-6'>
        <Outlet />
      </main>
    </div>
  );
}

export { App };