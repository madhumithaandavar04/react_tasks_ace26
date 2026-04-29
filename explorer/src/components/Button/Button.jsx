import React from 'react';
import './Button.scss';

const Button = ({ text, clickHandler, type = "button", className = "" }) => {
    return (
        <button
            type={type}
            className={`custom-btn ${className}`}
            onClick={clickHandler}
        >
            {text}
        </button>
    );
};

export default Button;