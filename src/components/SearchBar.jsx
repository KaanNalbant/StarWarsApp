import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ value, onChange, onSearch }) => {
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            onSearch();
        }
    };

    return (
        <div className="glass" style={{
            display: 'flex',
            alignItems: 'center',
            padding: '0.75rem 1.25rem',
            gap: '0.75rem',
            width: '100%',
            maxWidth: '600px',
            margin: '2rem auto',
        }}>
            <Search size={20} color="var(--accent-blue)" />
            <input
                type="text"
                placeholder="Search for starships by name or model..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                style={{
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: 'var(--text-primary)',
                    fontSize: '1rem',
                    width: '100%',
                }}
            />
        </div>
    );
};

export default SearchBar;
