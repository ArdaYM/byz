document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================
       1. Mobil Hamburger Menü Kontrolü
       ========================================== */
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            // Hamburger ikon animasyonu
            hamburgerBtn.classList.toggle('active');
            // Menü çekmecesi görünürlüğü
            navMenu.classList.toggle('active');
            
            // Hamburger ikon animasyonunu CSS olmadan basitçe tetikleyelim
            const spans = hamburgerBtn.querySelectorAll('span');
            if (hamburgerBtn.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(6px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Menü linklerine tıklandığında menüyü kapat
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
                
                const spans = hamburgerBtn.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
});
