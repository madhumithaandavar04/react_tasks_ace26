import { useContext, useState, memo } from 'react';
import { useNavigate } from 'react-router-dom';
import users from '../../assets/users.json';
import './login.css';
import AuthContext from '../../containers/auth-context/AuthContext';

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.username.trim() || !formData.password.trim()) {
      setError('Please enter both username and password.');
      return;
    }
    setIsLoading(true);
    const matchedUser = users.find(
      (u) =>
        u.username.toLowerCase() === formData.username.toLowerCase() &&
        u.password === formData.password
    );

    if (matchedUser) {
      login({ name: matchedUser.name, username: matchedUser.username });
      navigate('/categories/couches');
    } else {
      setError('Invalid username or password. Please try again.');
    }
    setIsLoading(false);
  };

  return (
    <section className="login-page">
      <section className="login-page__card">
        <section className="login-page__meta">
          <h1 className="login-page__meta-name">SITBACK</h1>
          <p className="login-page__meta-sub">FURNITURE</p>
        </section>

        <form className="login-page__form" onSubmit={handleSubmit} noValidate>
          <section className="login-page__field">
            <label className="login-page__label" htmlFor="loginUsername">
              Username
            </label>
            <input
              type="text"
              name="username"
              className="login-page__input"
              value={formData.username}
              onChange={handleChange}
            />
          </section>

          <section className="login-page__field">
            <label className="login-page__label" htmlFor="loginPassword">
              Password
            </label>
            <input
              type="password"
              name="password"
              className="login-page__input"
              value={formData.password}
              onChange={handleChange}
            />
          </section>

          {error && <p className="login-page__error">{error}</p>}

          <section className="login-page__form-footer">
            <button
              type="submit"
              className="login-page__submit-btn"
              id="loginSubmitBtn"
              disabled={isLoading}
            >
              {isLoading ? 'LOGGING IN...' : 'LOGIN'}
            </button>
          </section>
        </form>
      </section>
    </section>
  );
};

export default memo(Login);
