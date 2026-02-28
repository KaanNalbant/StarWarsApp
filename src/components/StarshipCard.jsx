import React from 'react';
import { useNavigate } from 'react-router-dom';

const StarshipCard = ({ starship }) => {
    const navigate = useNavigate();
    const id = starship.url.split('/').filter(Boolean).pop();
    const imageUrl = `https://starwars-visualguide.com/assets/img/starships/${id}.jpg`;

    return (
        <div
            className="glass glass-card fade-in"
            onClick={() => navigate(`/starship/${id}`)}
            style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}
        >
            <div style={{ width: '100%', height: '180px', borderRadius: '12px', overflow: 'hidden', background: '#1a1a1a' }}>
                <img
                    src={imageUrl}
                    alt={starship.name}
                    onError={(e) => {
                        e.target.src = 'https://starwars-visualguide.com/assets/img/placeholder.jpg';
                    }}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.1)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                />
            </div>
            <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--accent-blue)' }}>{starship.name}</h3>
                <p style={{ fontSize: '0.9rem' }}><span style={{ color: 'var(--text-primary)' }}>Model:</span> {starship.model}</p>
                <p style={{ fontSize: '0.9rem' }}><span style={{ color: 'var(--text-primary)' }}>Hyperdrive:</span> {starship.hyperdrive_rating}</p>
            </div>
        </div>
    );
};

export default StarshipCard;
