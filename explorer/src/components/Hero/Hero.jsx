import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPlaceNames } from '../../services/api';
import promoImg from '../../assets/promo.webp';
import Button from '../Button/Button';
import DropDown from '../DropDown/DropDown';
import './Hero.scss';

const Hero = () => {
    const [places, setPlaces] = useState([]);
    const [selectedPlace, setSelectedPlace] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPlaceNames = async () => {
            const data = await getPlaceNames();
            setPlaces(data);
        };
        fetchPlaceNames();
    }, []);

    const handleExplore = () => {
        if (selectedPlace) {
            navigate(`/details/${selectedPlace.toLowerCase()}`);
        }
    };

    return (
        <section className="hero-section">
            <section className="hero-content">
                <p className="hero-tagline">WELCOME TO EXPLORER</p>
                <h1 className="hero-title">
                    Your Adventure
                    Travel Expert in
                    the <span className="highlight">SOUTH</span>
                </h1>

                <section className="search-box">
                    <DropDown
                        dropdownOptions={places}
                        value={selectedPlace}
                        className={"hero-drop-down"}
                        onChange={(e) => setSelectedPlace(e.target.value)}
                    />
                    <Button
                        text="EXPLORE"
                        clickHandler={handleExplore}
                        className="explore-btn"
                    />
                </section>
            </section>
            <section className="hero-image-container">
                <img src={promoImg} alt="Adventure Promo" className="hero-image" />
            </section>
        </section>
    );
};

export default Hero;
