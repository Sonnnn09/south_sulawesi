document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.main-nav a');

    // 1. Toggle Menu Navigasi (Untuk Mobile)
    menuToggle.addEventListener('click', function() {
        mainNav.classList.toggle('active');
    });

    // 2. Tutup Menu Navigasi saat Link Diklik (Untuk Mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Hanya tutup jika mode navigasi aktif (asumsi mode mobile)
            if (mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
            }
        });
    });

    // 3. Implementasi Smooth Scrolling (untuk link internal)
    navLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Mencegah perilaku default (loncat)
            e.preventDefault();

            // Mendapatkan target ID dari href
            const targetId = this.getAttribute('href');
            
            // Menggulir ke target
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

});