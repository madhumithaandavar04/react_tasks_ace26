import './premium.css';

const Premium = () => {
  return (
    <section className="premium-page">
      <section className="premium-page__hero">
        <img
          src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&h=600&fit=crop&q=85"
          alt="The Belgian Premium Couch - Coming Soon"
          className="premium-page__hero-image"
        />
        <section className="premium-page__hero-overlay">
          <section className="premium-page__hero-content">
            <h1 className="premium-page__hero-title">The Belgian Premium Couch</h1>
            <p className="premium-page__hero-subtitle">Coming Soon</p>
          </section>
        </section>
      </section>
    </section>
  );
};

export default Premium;
