// === 1. TOMBOL SAPA PENGUNJUNG ===
const btnSapa = document.getElementById('btnSapa');
if (btnSapa) {
    btnSapa.addEventListener('click', function () {
        alert('Halo! Selamat datang di website Pesona Alam Kota Serang karya Agus Alvan J (241011401037).');
    });
}

// === 2. DATA WISATA & FILE VIDEO LOKAL ===
const dataWisata = {
    'pantai-anyer': {
        judul: 'Pantai Anyer & Carita',
        poster: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        video: 'video-anyer.mp4',
        deskripsi: 'Pantai ikonik di pesisir barat Banten yang menawarkan pasir putih landai, olahraga air, serta pemandangan matahari terbenam.',
        lokasi: 'Kec. Anyar, Kab. Serang, Banten',
        jam: '24 Jam',
        tiket: 'Rp 15.000 - Rp 25.000 / orang'
    },
    'gunung-karang': {
        judul: 'Gunung Karang',
        poster: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80',
        video: 'video-gunung-karang.mp4',
        deskripsi: 'Wisata pegunungan dengan udara sejuk dan panorama alam khas Banten.',
        lokasi: 'Perbatasan Serang & Pandeglang, Banten',
        jam: '24 Jam',
        tiket: 'Rp 10.000 / orang'
    },
    'curug-cigumawang': {
        judul: 'Air Terjun Cigumawang',
        poster: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=600&q=80',
        video: 'video-cigumawang.mp4',
        deskripsi: 'Air terjun asri di kawasan Padarincang dengan suasana pepohonan yang rimbun.',
        lokasi: 'Desa Bugel, Kec. Padarincang, Kab. Serang',
        jam: '07.00 - 17.00 WIB',
        tiket: 'Rp 10.000 / orang'
    },
    'rawa-dano': {
        judul: 'Rawa Dano',
        poster: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=600&q=80',
        video: 'video-rawa-dano.mp4',
        deskripsi: 'Kawasan cagar alam dan danau vulkanik purba yang tenang dan alami.',
        lokasi: 'Kec. Mancak & Padarincang, Kab. Serang',
        jam: '08.00 - 16.00 WIB',
        tiket: 'Gratis (Sesuai ketentuan kawasan)'
    },
    'pulau-sangiang': {
        judul: 'Pulau Sangiang',
        poster: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=600&q=80',
        video: 'video-sangiang.mp4',
        deskripsi: 'Destinasi bahari di Selat Sunda dengan spot snorkeling dan panorama laut.',
        lokasi: 'Selat Sunda (Akses via Anyer)',
        jam: '06.00 - 17.00 WIB',
        tiket: 'Paket Trip mulai Rp 150.000'
    },
    'curug-leuwi-bumi': {
        judul: 'Curug Leuwi Bumi',
        poster: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
        video: 'video-leuwi-bumi.mp4',
        deskripsi: 'Wisata alam dengan aliran air jernih dan tebing batu yang eksotis.',
        lokasi: 'Kec. Mandalawangi / Padarincang',
        jam: '07.00 - 17.00 WIB',
        tiket: 'Rp 15.000 / orang'
    }
};

// === 3. POP-UP WISATA (VIDEO + DETAIL) ===
function bukaDetail(id) {
    const wisata = dataWisata[id];
    const modal = document.getElementById('modalWisata');
    if (!wisata || !modal) return;

    const videoEl = document.getElementById('modalVideo');
    const sourceEl = document.getElementById('modalVideoSource');

    if (videoEl && sourceEl) {
        videoEl.poster = wisata.poster;
        sourceEl.src = wisata.video;
        videoEl.load();
        videoEl.play().catch(() => {});
    }

    document.getElementById('modalJudul').innerText = wisata.judul;
    document.getElementById('modalDeskripsi').innerText = wisata.deskripsi;
    document.getElementById('modalLokasi').innerText = wisata.lokasi;
    document.getElementById('modalJam').innerText = wisata.jam;
    document.getElementById('modalTiket').innerText = wisata.tiket;

    modal.style.display = 'flex';
}

function tutupDetail() {
    const videoEl = document.getElementById('modalVideo');
    const modal = document.getElementById('modalWisata');

    if (videoEl) {
        videoEl.pause();
        videoEl.currentTime = 0;
    }
    if (modal) {
        modal.style.display = 'none';
    }
}

// === 4. DATA & POP-UP FOTO UNTUK KULINER & PENGINAPAN ===
const dataKulinerPenginapan = {
    'rabeg-banten': {
        judul: 'Rabeg Banten',
        gambar: 'https://nnc-media.netralnews.com/2026/05/IMG-Netral-News-User-17553-YZU4321S0G.jpg',
        deskripsi: 'Masakan khas Banten berbahan daging dengan bumbu rempah yang kaya rasa.',
        baris1: '📍 <strong>Area:</strong> Kota Serang & sekitarnya',
        baris2: '🍽️ <strong>Cocok untuk:</strong> Makan siang atau makan malam'
    },
    'sate-bandeng': {
        judul: 'Sate Bandeng',
        gambar: 'https://www.indonesia.travel/contentassets/923ae59291604d67b318b3528544ba59/sate-bandeng.jpeg',
        deskripsi: 'Olahan ikan bandeng tanpa duri khas Serang yang dibumbui dan dipanggang.',
        baris1: '📍 <strong>Area:</strong> Pusat Kota Serang',
        baris2: '🎁 <strong>Keterangan:</strong> Cocok disantap langsung maupun oleh-oleh'
    },
    'nasi-sumsum': {
        judul: 'Nasi Sumsum',
        gambar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQe9YBczvg5GJFk2Uh4ceaUh3YAbjcFAFKE72a1RKqgDs_HR7TBQwLuafgR&s=10',
        deskripsi: 'Nasi hangat berbumbu gurih dengan sumsum khas Serang.',
        baris1: '📍 <strong>Area:</strong> Kota Serang, Banten',
        baris2: '⏰ <strong>Waktu Pas:</strong> Pagi hingga siang hari'
    },
    'emping-gipang': {
        judul: 'Emping Melinjo & Gipang',
        gambar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_MHWtowe7E9tUbscRiqnxCnJhoapPvbf6_lFNWZ8NEYjSCxd8B-VL4ZM&s=10',
        deskripsi: 'Camilan renyah dan manis khas Banten untuk dibawa pulang.',
        baris1: '📍 <strong>Area:</strong> Sentra oleh-oleh Serang',
        baris2: '🛍️ <strong>Keterangan:</strong> Buah tangan khas daerah'
    },
    'aston-serang': {
        judul: 'Aston Serang Hotel & Convention Center',
        gambar: 'https://cf.bstatic.com/xdata/images/hotel/max1024x768/536108629.jpg?k=52e9cfe71179947232593c8a635d3d09409bd6bf26ca73373f5d6cac96d5f29c&o=',
        deskripsi: 'Hotel nyaman di Kota Serang dengan fasilitas lengkap untuk beristirahat.',
        baris1: '📍 <strong>Lokasi:</strong> Jl. Syech Nawawi Al Bantani, Kota Serang',
        baris2: '🏨 <strong>Fasilitas:</strong> Kamar nyaman, kolam renang, area parkir'
    },
    'hotel-nunia-taman-sari': {
        judul: 'Hotel Nunia Taman Sari',
        gambar: 'https://images.trvl-media.com/lodging/103000000/102230000/102229700/102229606/16f4f039.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill',
        deskripsi: 'Pilihan penginapan di kawasan Taman Sari, Kota Serang untuk beristirahat.',
        baris1: '📍 <strong>Lokasi:</strong> Taman Sari, Kota Serang, Banten',
        baris2: '🏨 <strong>Fasilitas:</strong> Kamar istirahat & akses jalur kota'
    },
    'horison-ratu-serang': {
        judul: 'Horison Ultima Ratu Serang',
        gambar: 'https://img.cnt.traveloka.com/tvlk/apr-asset/Ixf4aptF5N2Qdfmh4fGGYhTN274kJXuNMkUAzpL5HuD9jzSxIGG5kZNhhHY-p7nw/hotel/asset/10000832-ad7349d839a55fbd7496784fdcf685a2.jpeg?tr=q-80,c-at_max,w-740,h-500&_src=imagekit',
        deskripsi: 'Hotel dengan suasana tenang dan akses mudah di Kota Serang.',
        baris1: '📍 <strong>Lokasi:</strong> Jl. K.H. Abdul Hadi, Kota Serang',
        baris2: '🏨 <strong>Fasilitas:</strong> Kamar nyaman & akses strategis'
    },
    'hotel-flamingo': {
        judul: 'Hotel Flamingo',
        gambar: 'https://img.cnt.traveloka.com/tvlk/apr-asset/dgXfoyh24ryQLRcGq00cIdKHRmotrWLNlvG-TxlcLxGkiDwaUSggleJNPRgIHCX6/hotel/asset/10003215-d4ea67c60938a0b8fb5a44a4908094a5.jpeg?tr=q-80,c-at_max,w-740,h-500&_src=imagekit',
        deskripsi: 'Pilihan akomodasi untuk beristirahat selama perjalanan di Kota Serang.',
        baris1: '📍 <strong>Lokasi:</strong> Kota Serang, Banten',
        baris2: '🏨 <strong>Fasilitas:</strong> Kamar nyaman untuk bermalam'
    }
};

function bukaInfo(id) {
    const item = dataKulinerPenginapan[id];
    const modal = document.getElementById('modalInfo');
    if (!item || !modal) return;

    document.getElementById('infoGambar').src = item.gambar;
    document.getElementById('infoGambar').alt = item.judul;
    document.getElementById('infoJudul').innerText = item.judul;
    document.getElementById('infoDeskripsi').innerText = item.deskripsi;
    document.getElementById('infoBaris1').innerHTML = item.baris1;
    document.getElementById('infoBaris2').innerHTML = item.baris2;

    modal.style.display = 'flex';
}

function tutupInfo() {
    const modal = document.getElementById('modalInfo');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Tutup pop-up jika klik di luar kotak modal
window.addEventListener('click', function (event) {
    const modalWisata = document.getElementById('modalWisata');
    const modalInfo = document.getElementById('modalInfo');

    if (modalWisata && event.target === modalWisata) {
        tutupDetail();
    }
    if (modalInfo && event.target === modalInfo) {
        tutupInfo();
    }
});