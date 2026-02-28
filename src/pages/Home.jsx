import React, { useState, useEffect } from 'react';
import { fetchStarships } from '../services/swapi';
import StarshipCard from '../components/StarshipCard';
import SearchBar from '../components/SearchBar';
import Loading from '../components/Loading';

const Home = () => {
    const [starships, setStarships] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [nextPage, setNextPage] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [isSearching, setIsSearching] = useState(false);

    const loadStarships = async (p = 1, query = '', append = false) => {
        try {
            setLoading(true);
            const data = await fetchStarships(p, query);
            setStarships(prev => append ? [...prev, ...data.results] : data.results);
            setNextPage(data.next);
            setLoading(false);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        loadStarships();
    }, []);

    const handleSearch = () => {
        setPage(1);
        loadStarships(1, searchQuery, false);
        setIsSearching(true);
    };

    const loadMore = () => {
        if (nextPage) {
            const nextP = page + 1;
            setPage(nextP);
            loadStarships(nextP, searchQuery, true);
        }
    };

    return (
        <div className="container">
            <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1 style={{
                    fontSize: '3.5rem',
                    background: 'linear-gradient(to right, var(--accent-blue), var(--accent-purple))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '1rem'
                }}>
                    STAR WARS
                </h1>
                <p style={{ letterSpacing: '4px', textTransform: 'uppercase', fontSize: '0.9rem', fontWeight: 600 }}>Explore the Fleet</p>
            </header>

            <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                onSearch={handleSearch}
            />

            {error ? (
                <div style={{ textAlign: 'center', margin: '3rem', color: '#ff4d4d' }}>
                    <p>Error: {error}</p>
                </div>
            ) : (
                <>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                        gap: '1.5rem',
                        marginBottom: '3rem'
                    }}>
                        {starships.map((ship, idx) => (
                            <StarshipCard key={`${ship.name}-${idx}`} starship={ship} />
                        ))}
                    </div>

                    {loading && <Loading />}

                    {!loading && nextPage && (
                        <div style={{ textAlign: 'center', margin: '3rem 0' }}>
                            <button
                                className="glass"
                                onClick={loadMore}
                                style={{
                                    padding: '1rem 3rem',
                                    fontSize: '1rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    color: 'var(--text-primary)',
                                    transition: 'var(--transition)',
                                    border: '1px solid var(--accent-blue)',
                                }}
                                onMouseOver={(e) => {
                                    e.target.style.background = 'var(--accent-blue)';
                                    e.target.style.color = 'black';
                                }}
                                onMouseOut={(e) => {
                                    e.target.style.background = 'var(--card-bg)';
                                    e.target.style.color = 'var(--text-primary)';
                                }}
                            >
                                Load More Starships
                            </button>
                        </div>
                    )}

                    {!loading && starships.length === 0 && (
                        <div style={{ textAlign: 'center', margin: '3rem' }}>
                            <p>No starships found. Try a different search.</p>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Home;
