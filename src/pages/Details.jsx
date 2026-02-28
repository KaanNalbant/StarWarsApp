import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchStarshipDetails } from '../services/swapi';
import Loading from '../components/Loading';
import { ArrowLeft, Users, Zap, User, Package, Factory, Gauge } from 'lucide-react';

const Details = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [starship, setStarship] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadDetails = async () => {
            try {
                const data = await fetchStarshipDetails(id);
                setStarship(data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };
        loadDetails();
    }, [id]);

    if (loading) return <div style={{ height: '80vh', display: 'flex', alignItems: 'center' }}><Loading /></div>;
    if (error) return <div style={{ textAlign: 'center', marginTop: '5rem', color: '#ff4d4d' }}>Error: {error}</div>;

    const imageUrl = `https://starwars-visualguide.com/assets/img/starships/${id}.jpg`;

    const StatItem = ({ icon: Icon, label, value }) => (
        <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '1rem',
            background: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
        }}>
            <div style={{
                padding: '0.75rem',
                background: 'rgba(0, 210, 255, 0.1)',
                borderRadius: '10px',
                color: 'var(--accent-blue)',
            }}>
                <Icon size={24} />
            </div>
            <div>
                <p style={{ fontSize: '0.8rem', opacity: 0.6, fontWeight: 500 }}>{label}</p>
                <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>{value}</p>
            </div>
        </div>
    );

    return (
        <div className="container" style={{ maxWidth: '800px', padding: '3rem 1rem' }}>
            <button
                onClick={() => navigate('/')}
                className="glass"
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.5rem',
                    border: 'none',
                    color: 'var(--text-primary)',
                    cursor: 'pointer',
                    marginBottom: '2rem',
                    fontWeight: 600,
                    transition: 'var(--transition)',
                }}
                onMouseOver={(e) => { e.target.style.transform = 'translateX(-5px)'; e.target.style.color = 'var(--accent-blue)'; }}
                onMouseOut={(e) => { e.target.style.transform = 'translateX(0)'; e.target.style.color = 'var(--text-primary)'; }}
            >
                <ArrowLeft size={20} />
                Back to Fleet
            </button>

            <div className="glass fade-in" style={{ padding: '2rem', borderRadius: '24px' }}>
                <div style={{
                    width: '100%',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    marginBottom: '2rem',
                    background: '#1a1a1a',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)'
                }}>
                    <img
                        src={imageUrl}
                        alt={starship.name}
                        onError={(e) => {
                            e.target.src = 'https://starwars-visualguide.com/assets/img/placeholder.jpg';
                        }}
                        style={{ width: '100%', objectFit: 'cover' }}
                    />
                </div>

                <h1 style={{
                    fontSize: '3rem',
                    marginBottom: '1rem',
                    textAlign: 'center',
                    color: 'var(--accent-blue)'
                }}>{starship.name}</h1>
                <p style={{ textAlign: 'center', fontSize: '1.25rem', marginBottom: '2rem', fontStyle: 'italic' }}>{starship.model}</p>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '1rem',
                }}>
                    <StatItem icon={Factory} label="Manufacturer" value={starship.manufacturer} />
                    <StatItem icon={Zap} label="Max Speed" value={starship.max_atmosphering_speed} />
                    <StatItem icon={User} label="Crew" value={starship.crew} />
                    <StatItem icon={Users} label="Passengers" value={starship.passengers} />
                    <StatItem icon={Package} label="Cargo Capacity" value={starship.cargo_capacity} />
                    <StatItem icon={Gauge} label="Hyperdrive" value={starship.hyperdrive_rating} />
                </div>
            </div>
        </div>
    );
};

export default Details;
