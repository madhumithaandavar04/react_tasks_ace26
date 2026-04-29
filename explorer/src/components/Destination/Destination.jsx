
import { useNavigate } from 'react-router-dom';
import Button from '../Button/Button';
import './Destination.scss';
import { getImagePath } from '../../utils/getImage';

const Destination = ({ place }) => {
    const navigate = useNavigate();

    const handleReadMore = () => {
        const city = place.city.toLowerCase();
        navigate(`/details/${city}`);
    };

    return (
        <section className="destination-card" key={`destination-${place.id}`}>
            <figure className="card-image-wrapper">
                <img src={getImagePath(place.city)} alt={place.city} className="card-image" />
            </figure>
            <article className="card-content">
                <h3 className="card-title">{place.place}</h3>
                <h4 className="card-city">{place.city}</h4>
                <p className="card-description">{place.shortDescription}</p>
                <div className="card-footer">
                    <Button
                        text="READ MORE"
                        clickHandler={handleReadMore}
                        className="read-more-btn"
                    />
                </div>
            </article>
        </section>
    );
};



export default Destination;