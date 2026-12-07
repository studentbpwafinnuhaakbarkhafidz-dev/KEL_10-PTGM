// Contoh fungsi JavaScript interaktif sederhana untuk mengganti gambar
function gantiGambar() {
    const img = document.getElementById('displayImage');
    
    // Logika sederhana untuk berganti antara dua gambar (pastikan file gambar2.jpg ada, atau ubah namanya)
    if (img.src.includes('gambar.jpg')) {
        img.src = ''; 
    } else {
        img.src = '';
    }
}

// Tambahan interaksi opsional: Pesan saat halaman dimuat
console.log("Aplikasi Web Multimedia berhasil dimuat dan berjalan dengan JavaScript!");