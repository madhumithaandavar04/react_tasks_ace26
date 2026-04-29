import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPlaceDetail,getSimilarPlaces, getWeather } from '../../services/api';
import Destination from '../../components/Destination/Destination';
import './Details.scss';
import { getImagePath } from '../../utils/getImage';

const Details = () => {
    const {placeName } = useParams();
    const [detail, setDetail] = useState(null);
    const [similar, setSimilar] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
   const[weather,setWeather]=useState('');
    const navigate = useNavigate();

       useEffect(() => {
    const fetchData = async () => {
        setIsLoading(true);
        try {
            const [detailData, similarData, weatherData] = await Promise.all([
                getPlaceDetail(placeName),
                getSimilarPlaces(placeName),
                getWeather(placeName)
            ]);
            setDetail(detailData);
            setSimilar(similarData);
            setWeather(weatherData);
        } catch (error) {
            console.error("Failed to fetch destination data:", error);
        } finally {
            setIsLoading(false);
        }
    };
    fetchData();
}, [placeName, navigate]);;

    if (isLoading)return <div className="loading-state">Loading...</div>
    if (!detail)return <div className="error-state">Place not found</div>;
  return (
        <>
            <section className="details-header">
                <section className="header-info">
                    <h1 className="header-city-name">{detail.city}</h1>
                    <div className="promo-box">
                        <h2 className="promo-text">{detail.place}</h2>
                    </div>
                    <div className="weather-info">
                        <span className="temp">{Number(weather).toFixed()}°C</span>
                    </div>
                </section>
                <figure className="header-image-wrapper">
                    <img src={getImagePath(detail.city)} alt={detail.city} className="header-image" />
                </figure>
            </section>

            <section className="details-content container" id="detailsContent">
                <div className="description-text">
                    {detail.fullDescription.split('\\n').map((paragraph, index) => (
                        <p key={index} className='para'>{paragraph}</p>
                    ))}
                </div>
            </section>

            <section className="similar-destinations" id="similarDestinations">
                <div className="container">
                    <h2 className="similar-title">Similar Destinations</h2>
                    <p className="similar-subtitle">Because you liked {detail.city}</p>
                    <div className="similar-grid">
                        {similar.map((destination) => (
                            <Destination key={destination.city} place={destination} />
                        ))}
                    </div>
                </div>
            </section>
        </>
    );

};

export default Details;