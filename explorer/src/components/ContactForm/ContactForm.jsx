import React, { useState, useEffect } from 'react';
import { getPlaceNames } from '../../services/api';
import DropDown from '../DropDown/DropDown';
import Button from '../Button/Button';
import SuccessBanner from './SuccessBanner';
import './ContactForm.scss';

const ContactForm = () => {
    const [places, setPlaces] = useState([]);
    const [formData, setFormData] = useState({
        name: '',
        homeTown: '',
        destination: '',
        contactNumber: ''
    });
    const [isSubmitted, setIsSubmitted] = useState(false);

    useEffect(() => {
        const fetchPlaces = async () => {
            const data = await getPlaceNames();
            setPlaces(data);
        };
        fetchPlaces();
    }, []);

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [id]: value
        }));
    };

    const handleDropdownChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const regex = /^[6-9]\d{9}$/;
        if (formData.name && formData.homeTown && formData.destination && formData.contactNumber) {
            if (formData.homeTown === formData.destination) {
                alert("Please choose different destination");
                return;
            }
            if (!regex.test(formData.contactNumber)) {
                alert("Enter valid ph no");
                return;
            }
            setIsSubmitted(true);
            setTimeout(() => {
                setFormData({
                    name: '',
                    homeTown: '',
                    destination: '',
                    contactNumber: ''
                })
                setIsSubmitted(false);
            }, 5000);
        } else {
            alert('Please fill all fields');
        }
    };

    return (
        <section className="contact-section">
            <section className="contact-header">
                <h2 className="title-primary">Contact Us</h2>
                <p className="subtitle">Our Sales Team will reach out to you ASAP!</p>
            </section>

            <form className="contact-form" onSubmit={handleSubmit}>
                <section className="form-group">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input
                        type="text"
                        id="name"
                        className="form-input"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                    />
                </section>

                <section className="form-group">
                    <label htmlFor="homeTown" className="form-label">Your Home Town</label>
                    <DropDown
                        id="homeTown"
                        dropdownOptions={places}
                        value={formData.homeTown}
                        className={"form-drop-down"}
                        onChange={(e) => handleDropdownChange('homeTown', e.target.value)}
                    />
                </section>

                <section className="form-group">
                    <label htmlFor="destination" className="form-label">Where would you like to go?</label>
                    <DropDown
                        id="destination"
                        dropdownOptions={places}
                        value={formData.destination}
                        className={"form-drop-down"}
                        onChange={(e) => handleDropdownChange('destination', e.target.value)}
                    />
                </section>

                <section className="form-group">
                    <label htmlFor="contactNumber" className="form-label">Contact Number</label>
                    <input
                        id="contactNumber"
                        className="form-input"
                        value={formData.contactNumber}
                        onChange={handleChange}
                        placeholder="Enter your contact number"
                    />
                </section>

                <Button
                    text="SUBMIT INTEREST"
                    type="submit"
                    className="submit-btn"
                />
            </form>
            {isSubmitted && (
                <SuccessBanner formData={formData} />
            )}
        </section>
    );
};

export default ContactForm;