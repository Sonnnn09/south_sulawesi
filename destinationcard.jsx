// src/components/DestinationCard.jsx
import React from 'react';

const DestinationCard = ({ imgSrc, title, description, linkUrl }) => {
    return (
        <div className="card">
            <img src={imgSrc} alt={title} />
            <h3>{title}</h3>
            <p>{description}</p>
            <a href={linkUrl} className="btn-card">SEE MORE</a>
        </div>
    );
};

export default DestinationCard;