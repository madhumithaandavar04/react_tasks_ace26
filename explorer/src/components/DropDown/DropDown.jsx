import React from 'react';
import './DropDown.scss';

const DropDown = ({ dropdownOptions, value, onChange, placeholder = "Choose", className, id }) => {
    return (
        <section className="dropdown-container">
            <select
                className={`custom-select ${className}`}
                value={value}
                onChange={onChange}
                id={id}
            >
                <option value="" disabled>{placeholder}</option>
                {dropdownOptions?.map((option, index) => (
                    <option key={index} value={option}>
                        {option}
                    </option>
                ))}
            </select>
        </section>
    );
};

export default DropDown;