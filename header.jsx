// src/components/Header.jsx
import React, { useState, useEffect } from 'react';
// Asumsikan Anda mengimpor file CSS utama di App.js atau index.js

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handleScrollLinkClick = (e, targetId) => {
        e.preventDefault();
        // Implementasi smooth scroll
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
        // Tutup menu setelah klik (untuk mobile)
        if (isMenuOpen) {
            setIsMenuOpen(false);
        }
    };

    return (
        <header className="main-header">
            <div className="logo">SOUTH SULAWESI</div>
            
            <nav className={`main-nav ${isMenuOpen ? 'active' : ''}`}>
                <a href="#home" onClick={(e) => handleScrollLinkClick(e, '#home')}>Home</a>
                <a href="#sulawesi-overview" onClick={(e) => handleScrollLinkClick(e, '#sulawesi-overview')}>South Sulawesi</a>
                <a href="#destination" onClick={(e) => handleScrollLinkClick(e, '#destination')}>Destination</a>
                <a href="#culture" onClick={(e) => handleScrollLinkClick(e, '#culture')}>Culture</a>
            </nav>
            
            <button 
                className="menu-toggle" 
                aria-label="Toggle navigation"
                onClick={toggleMenu}
            >
                &#9776;
            </button>
        </header>
    );
};

export default Header;