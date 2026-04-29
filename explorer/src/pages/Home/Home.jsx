import { useEffect, useState } from 'react';
import { getPlaces } from '../../services/api';
import Hero from '../../components/Hero/Hero';
import Destination from '../../components/Destination/Destination';
import './Home.scss';

const Home = () => {
    const [destinations, setDestinations] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDestinations = async () => {
            try {
                setIsLoading(true);
                const result = await getPlaces();
                setDestinations(result);
            } catch (err) {
                setError('Failed to load destinations');
            } finally {
                setIsLoading(false);
            }
        };
        fetchDestinations();
    }, []);

    if (isLoading) return <div className="loading-state">Loading...</div>;
    if (error) return <div className="error-state">{error}</div>;

    return (
        <>
            <Hero />
            
            <section className="destinations-section">
                <section className="container">
                    <section className="section-header">
                        <h2 className="section-title">Destinations</h2>
                        <p className="section-subtitle">Just for you. Because you and your bike are special to us!</p>
                    </section>
                    
                    <section className="destinations-grid">
                        {destinations.map((destination) => (
                            <Destination key={destination.city} place={destination} />
                        ))}
                    </section>
                </section>
            </section>
        </>
    );
};

export default Home;