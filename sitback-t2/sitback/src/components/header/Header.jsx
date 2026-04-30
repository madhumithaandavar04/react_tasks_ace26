import { useContext, useState, memo } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../../utils/constants';
import './header.css';
import AuthContext from '../../containers/auth-context/AuthContext';

const Header = () => {
  const { currentUser, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
  };

  const handleLogoClick = () => {
    navigate('/categories/couches');
  };

  return (
    <header className="app-header">
      <h1 className="app-header__logo" onClick={handleLogoClick}>
        SITBACK
      </h1>
      <nav className="app-header__nav">
        {CATEGORIES.map((category) => (
          <NavLink
            key={category.id}
            to={`/categories/${category.id}`}
            className={({ isActive }) =>
              isActive
                ? 'app-header__nav-link app-header__nav-link--active'
                : 'app-header__nav-link'
            }
          >
            {category.label}
          </NavLink>
        ))}
        <NavLink
          to="/premium"
          className={({ isActive }) =>
            isActive
              ? 'app-header__nav-link app-header__nav-link--active'
              : 'app-header__nav-link'
          }
        >
          PREMIUM *
        </NavLink>
      </nav>
      <section>
        {currentUser ? (
          <section className="app-header__user-menu">
            <div
              className="app-header__user"
              onClick={() => setDropdownOpen((prev) => !prev)}
            >
              {currentUser.name} <span>▾</span>
            </div>
            {dropdownOpen && (
              <section className="app-header__dropdown">
                <div
                  className="app-header__dropdown-item"
                  onClick={handleLogout}
                >
                  Logout
                </div>
              </section>
            )}
          </section>
        ) : (
          <div
            className="app-header__login-btn"
            onClick={() => navigate('/login')}
          >
            Login Now
          </div>
        )}
      </section>

    </header>
  );
};

export default memo(Header);
