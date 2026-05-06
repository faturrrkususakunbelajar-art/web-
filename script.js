// Menangani Interaksi Halaman
document.addEventListener('DOMContentLoaded', () => {
    console.log("DigiNexus JS Loaded!");

    // 1. Navbar Scroll Effect
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
            nav.style.padding = "1rem 10%";
        } else {
            nav.style.boxShadow = "0 1px 3px rgba(0,0,0,0.1)";
            nav.style.padding = "1.5rem 10%";
        }
    });

    // 2. Alert Sederhana untuk Tombol Pesan (Halaman Produk)
    const orderButtons = document.querySelectorAll('.btn-buy');
    orderButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productName = e.target.parentElement.querySelector('h3').innerText;
            alert(`Terima kasih! Anda tertarik pada ${productName}. Silakan isi form kontak untuk konsultasi lebih lanjut.`);
        });
    });

    // 3. Validasi Form Sederhana
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', () => {
            console.log("Mengirim data ke Flask...");
        });
    }
});
