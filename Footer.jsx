// src/components/Footer.jsx
import React from 'react';

const Footer = () => {
    // Placeholder untuk link yang diminta
    const infoLinks = [
        { name: 'Tentang Kami', url: '#' },
        { name: 'Kontak', url: '#' },
        { name: 'FAQ', url: '#' },
    ];

    const exploreLinks = [
        { name: 'Destinasi Populer', url: '#destination' },
        { name: 'Seni & Budaya', url: '#culture' },
        { name: 'Berita Terbaru', url: '#' },
    ];

    return (
        <footer>
            <div className="footer-content">
                <div className="footer-links">
                    <h4>Informasi</h4>
                    {infoLinks.map((link, index) => (
                        <a key={index} href={link.url}>{link.name}</a>
                    ))}
                </div>
                <div className="footer-links">
                    <h4>Jelajahi</h4>
                    {exploreLinks.map((link, index) => (
                        <a key={index} href={link.url}>{link.name}</a>
                    ))}
                </div>
                <div className="footer-contact">
                    <h4>Hubungi Kami</h4>
                    <p>Email: info@southsulawesi.com</p>
                    <p>Telepon: +62 812 XXXX</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2025 SOUTH SULAWESI. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;