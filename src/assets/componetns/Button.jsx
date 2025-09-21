
import React from 'react';

const Button = ({ children, type = "primary", size = "md" ,onClick}) => {
    const typeClass =
        type === "primary"
            ? "button-primary"
            : type === "secondary"
            ? "button-secondary"
            : type === "button-border-gr"
            ? "button-border-gr"
            : "button-border";
    const sizeClass =
        size === "sm"
            ? "btn-sm"
            : size === "lg"
            ? "btn-lg"
            : "btn-md"; // 기본 md

    return (
        <button className={`${typeClass} ${sizeClass}`}
                onClick={onClick}
        >
            {children}
        </button>
    );
};

export default Button;