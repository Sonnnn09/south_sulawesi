// src/App.jsx
import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import DestinationCard from './components/DestinationCard';
// Impor file CSS jika belum diimpor di index.js
import '../style.css'; 

// Data Destinasi (Contoh data dinamis)
const destinationsData = [
    { 
        id: 1, 
        title: 'Tana Toraja', 
        description: 'Makam kuno dan upacara adat yang unik.', 
        imgSrc: 'placeholder-tana-toraja.jpg', 
        linkUrl: '#' 
    },
    { 
        id: 2, 
        title: 'Pantai Tanjung Bira', 
        description: 'Pasir putih lembut dan air laut yang jernih.', 
        imgSrc: 'placeholder-bira.jpg', 
        linkUrl: '#' 
    },
    { 
        id: 3, 
        title: 'Fort Rotterdam', 
        description: 'Jejak sejarah peninggalan VOC di Makassar.', 
        imgSrc: 'placeholder-fort.jpg', 
        linkUrl: '#' 
    },
];

const App = () => {
    return (
        <div className="App">
            <Header />

            {/* Section Home (Hero) */}
            <section id="home" className="hero-section">
                <div className="hero-content">
                    <h1>Jelajahi Keindahan Sulawesi Selatan</h1>
                    <p>Temukan kekayaan alam, sejarah, dan budaya yang menawan di jantung Indonesia Timur.</p>
                    <a href="#" className="btn-primary">LIHAT SELENGKAPNYA</a>
                </div>
            </section>

            {/* Section South Sulawesi (Overview) */}
            <section id="sulawesi-overview" className="content-section">
                <h2>South Sulawesi</h2>
                <div className="text-block">
                    <p>Sulawesi Selatan (Sulsel) adalah provinsi yang kaya akan keindahan geografis dan warisan budaya yang mendalam, dari pegunungan Toraja yang mistis hingga pantai-pantai Makassar yang ramai. Ini adalah rumah bagi empat suku utama: Bugis, Makassar, Mandar, dan Toraja.</p>
                </div>
                <a href="#" className="btn-secondary">SEE MORE (Link Overview)</a>
            </section>

            {/* Section Destination */}
            <section id="destination" className="content-section destination-grid">
                <h2>Destination</h2>
                <div className="card-container">
                    {/* Mapping data untuk membuat kartu secara dinamis */}
                    {destinationsData.map(dest => (
                        <DestinationCard 
                            key={dest.id}
                            title={dest.title}
                            description={dest.description}
                            imgSrc={dest.imgSrc}
                            linkUrl={dest.linkUrl}
                        />
                    ))}
                </div>
                <a href="#" className="btn-secondary full-width-btn">SEE MORE (Link Semua Destinasi)</a>
            </section>

            {/* Section Culture*/}
            <section id="culture" className="content-section culture-detail">
                <h2>Culture</h2>
                <p>Kebudayaan di Sulawesi Selatan sangat beragam, terkenal dengan tradisi pelaut ulung (Kapal Pinisi) dan sistem kekerabatan yang kuat. Upacara adat Rambu Solo di Toraja adalah salah satu daya tarik budaya yang paling terkenal.</p>
                <a href="#" className="btn-secondary">SEE MORE (Link Budaya)</a>
            </section>

            <Footer />
        </div>
    );
};

export default App;