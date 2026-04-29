import React from 'react';
import './SuccessBanner.scss';

const SuccessBanner = ({ formData }) => {
    return (
        <section className="success-banner" id="successBanner">
            <p className="success-message">Thank you <span>{formData.name}</span> for expressing your interest in travel with us. Our Sales team will get back with the best packages from <span>{formData.homeTown}</span> to <span>{formData.destination}</span>.</p>
        </section>
    );
};

export default SuccessBanner;
