import { useNavigate } from 'react-router-dom';
import './not-found.css';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
        <h1 className="not-found-page__code">404</h1>
        <p className="not-found-page__message">The page you&apos;re looking for doesn&apos;t exist.</p>
        <button
          className="not-found-page__home-btn"
          onClick={() => navigate('/categories/couches')}
        >
          Back to Shop
        </button>
    </div>
  );
};

export default NotFound;
