// --- 1. Tombol "Hubungi Saya" di Beranda ---
const sapaBtn = document.getElementById('sapa-btn');
if (sapaBtn) {
    sapaBtn.addEventListener('click', function() {
        alert('Terima kasih sudah berkunjung! Silakan gulir ke bagian Kontak untuk mengirimkan email atau terhubung via LinkedIn.');
    });
}

// --- 2. Efek Scroll Halus (Smooth Scrolling) untuk Menu Navigasi ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); 
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// --- 3. Logika untuk Modal / Lightbox Sertifikat ---
const modal = document.getElementById('modal-cert');
const closeBtn = document.querySelector('.close-btn');
const modalImg = modal.querySelector('img'); 

// Daftar ID dari ketiga gambar sertifikat
const thumbnails = ['thumb-ak3u', 'thumb-msib', 'thumb-bootcamp'];

thumbnails.forEach(id => {
    const thumb = document.getElementById(id);
    if (thumb) {
        thumb.addEventListener('click', function() {
            // Mengganti gambar yang membesar sesuai dengan sertifikat yang diklik
            modalImg.src = this.src; 
            modal.style.display = 'flex';
            
            // Jeda sedikit agar animasi munculnya terlihat halus
            setTimeout(() => {
                modal.classList.add('show');
            }, 10);
        });
    }
});

// Menutup gambar saat tombol 'X' merah diklik
if (closeBtn) {
    closeBtn.addEventListener('click', function() {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    });
}

// Menutup gambar saat pengunjung mengklik area gelap di sekitar sertifikat
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
});