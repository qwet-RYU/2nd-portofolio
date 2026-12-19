const tombolMenu = document.querySelector('.nav-toggle');
const menu = document.querySelector('.nav-menu');
const linkMenu = document.querySelectorAll('.nav-links a');

function aturMenu(buka) {
  menu.classList.toggle('terbuka', buka);
  tombolMenu.setAttribute('aria-expanded', buka);
  tombolMenu.setAttribute('aria-label', buka ? 'Tutup menu' : 'Buka menu');
}

tombolMenu.addEventListener('click', () => {
  const sedangTerbuka = menu.classList.contains('terbuka');
  aturMenu(!sedangTerbuka);
});

linkMenu.forEach((link) => {
  link.addEventListener('click', () => aturMenu(false));
});


// INFINITE CAROUSEL
const semuaTrack = document.querySelectorAll('.carousel-track');

semuaTrack.forEach((track) => {
  const fotoAsli = [...track.children];
  fotoAsli.forEach((foto) => {
    const salinan = foto.cloneNode(true);
    salinan.setAttribute('aria-hidden', 'true');
    track.appendChild(salinan);
  });
});

const lightbox = document.querySelector('.lightbox');
const gambarBesar = lightbox.querySelector('img');
const tombolTutup = lightbox.querySelector('.lightbox-tutup');

function bukaLightbox(gambar) {
  gambarBesar.src = gambar.src;
  gambarBesar.alt = gambar.alt;
  lightbox.showModal();
}

function tutupLightbox() {
  if (lightbox.classList.contains('menutup')) return;

  lightbox.classList.add('menutup');
  gambarBesar.addEventListener('animationend', () => {
    lightbox.classList.remove('menutup');
    lightbox.close();
  }, { once: true });
}

document.addEventListener('click', (event) => {
  const gambar = event.target.closest('.bisa-zoom');
  if (gambar) bukaLightbox(gambar);
});

tombolTutup.addEventListener('click', tutupLightbox);

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) tutupLightbox();
});

lightbox.addEventListener('cancel', (event) => {
  event.preventDefault();
  tutupLightbox();
});

// GANTI BAHASA
const teksDeskripsi = {
  id: `Halo! Namaku Ryu, aku siswa dari HSI Boarding School. Sifatku kreatif dan inspiratif. Ini penjelasan tentang kreasiku. 

•Tech: Semua tentang teknologi. Aku sudah menguasai HTML, CSS, Javascript, Python, dan ini adalah proyek-proyekku.

•Diniyyah: Semua video Qur'an dan penjelasan mutun.

•Bahasa: Keterampilan dan pengetahuanku dalam bahasa Inggris dan Arab dalam aksi.

•Multimedia: Hasil karyaku dari menggunakan Unity dan Blender. Ini game dan render-ku.`,
  en: `Hi! I'm Ryu, a student at HSI Boarding School. I'm creative and inspiring. Here's an overview of my work.

•Tech: Everything about technology. I've learned HTML, CSS, JavaScript, and Python, and here are my projects.

•Diniyyah: All my Qur'an videos and mutun explanations.

•Languages: My English and Arabic skills in action.

•Multimedia: My work with Unity and Blender. Here are my games and renders.
`,
  ar: `مَرْحَبًا! أَنَا رِيُو، الطَّالِبُ مِنْ مَدْرَسَةِ هَسَعَ الدَّاخِلِيَّةِ. شَخْصِيَّتِي إِبْدَاعِيَّةٌ وَمُلْهِمَةٌ. إِلَيْكُمْ شَرْحٌ إِبْدَاعِيٌّ.

•التِّقْنِيَّةُ: كُلُّ شَيْءٍ عَنِ التِّقْنِيَّةِ. لَقَدْ أَتْقَنْتُ إِتْشْ تِي إِمْ إِلْ وَسِي إِسْ إِسْ وَجَافَا سْكْرِيبْتْ وَبَايْثُونَ، وَهَذِهِ هِيَ مَشَارِيعِي.

 •الدِّينِيَّةُ: كُلُّ فِيدْيُوهَاتِ الْقُرْآنِ وَشَرْحُ الْمُتُونِ.

 •اللُّغَاتُ: مَهَارَاتِي وَمَعْرِفَتِي فِي الْإِنْجِلِيزِيَّةِ وَالْعَرَبِيَّةِ قَيْدُ التَّطْبِيقِ.

 •الْوَسَائِطُ الْمُتَعَدِّدَةُ: نَتَائِجِي مِنِ اسْتِخْدَامِ يُونِيتِي وَبْلِينْدَر. هَذِهِ أَلْعَابِي وَعُرُوضِي.`
};

const elDeskripsi = document.querySelector('.teks-deskripsi');
const tombolBahasa = document.querySelectorAll('.btn-bahasa');

function gantiBahasa(bahasa) {
  tombolBahasa.forEach((tombol) => {
    const aktif = tombol.dataset.bahasa === bahasa;
    tombol.classList.toggle('aktif', aktif);
    tombol.setAttribute('aria-pressed', aktif);
  });

  elDeskripsi.classList.add('ganti');

  setTimeout(() => {
    elDeskripsi.textContent = teksDeskripsi[bahasa];
    elDeskripsi.lang = bahasa;
    elDeskripsi.dir = bahasa === 'ar' ? 'rtl' : 'ltr';
    elDeskripsi.classList.remove('ganti');
  }, 300);
}

tombolBahasa.forEach((tombol) => {
  tombol.addEventListener('click', () => gantiBahasa(tombol.dataset.bahasa));
});

gantiBahasa('id');

function kunciTinggiDeskripsi() {
  const bahasaAktif = document.querySelector('.btn-bahasa.aktif').dataset.bahasa;
  elDeskripsi.style.minHeight = '';
  let tertinggi = 0;

  Object.keys(teksDeskripsi).forEach((kode) => {
    elDeskripsi.textContent = teksDeskripsi[kode];
    elDeskripsi.dir = kode === 'ar' ? 'rtl' : 'ltr';
    tertinggi = Math.max(tertinggi, elDeskripsi.offsetHeight);
  });

  elDeskripsi.textContent = teksDeskripsi[bahasaAktif];
  elDeskripsi.dir = bahasaAktif === 'ar' ? 'rtl' : 'ltr';
  elDeskripsi.style.minHeight = `${tertinggi}px`;
}

document.fonts.ready.then(kunciTinggiDeskripsi);
window.addEventListener('resize', kunciTinggiDeskripsi);

// CARD CAROUSEL
const kartuBidang = document.querySelectorAll('.kartu');
const panahKiri = document.querySelector('.panah-kiri');
const panahKanan = document.querySelector('.panah-kanan');
const tombolConfirm = document.querySelector('.btn-confirm');

let indeksAktif = 0;

function aturPosisi() {
  const jumlah = kartuBidang.length;

  kartuBidang.forEach((kartu, i) => {
    let posisi = (i - indeksAktif + jumlah) % jumlah;
    if (posisi === jumlah - 1) posisi = -1;

    kartu.dataset.posisi = posisi;
    kartu.setAttribute('aria-hidden', posisi !== 0);
  });
}

function geser(arah) {
  const jumlah = kartuBidang.length;
  indeksAktif = (indeksAktif + arah + jumlah) % jumlah;
  aturPosisi();
}

panahKiri.addEventListener('click', () => geser(-1));
panahKanan.addEventListener('click', () => geser(1));

kartuBidang.forEach((kartu) => {
  kartu.addEventListener('click', () => {
    const posisi = Number(kartu.dataset.posisi);
    if (posisi === 1 || posisi === -1) geser(posisi);
  });
});

tombolConfirm.addEventListener('click', () => {
  const pilihan = kartuBidang[indeksAktif].dataset.bidang;
  tampilkanGaleri(pilihan);
});


aturPosisi();

// GALERI DATA
// tipe "zoom" = buka lightbox, tipe "link" = buka tab baru
const galeriData = {
  tech: {
    judul: "Tech",
    items: [
      { tipe: "zoom", judul: "Hour of Code",  gambar: "album/1st certificate.jpg" },
      { tipe: "zoom", judul: "Mahir Dev Certificate", gambar: "album/Mahir-Dev.png" },
      { tipe: "link", judul: "Pokemon API",   gambar: "album/pokemon.webp",   badge: "Code", url: "https://www.online-python.com/ucC9YOFioj" },
      { tipe: "link", judul: "Sipustaka",     gambar: "album/photo1.jpg",     badge: "Web",  url: "https://theanoninymus.pythonanywhere.com/" },
      { tipe: "link", judul: "Kamen Rider Voting", gambar: "album/Zeztz-Icon.png",     badge: "Web",  url: "https://qwet-ryu.github.io/ReiwaRider/" },
      { tipe: "link", judul: "Overwatch Stats", gambar: "album/OW.png",     badge: "Web",  url: "https://overwatch-stats.vercel.app/" },
      { tipe: "link", judul: "Kantin HSI", gambar: "album/dashboard.jpg",     badge: "Web",  url: "https://qwet-ryu.github.io/JS-Dashboard/" },
      { tipe: "link", judul: "Recipe Finder", gambar: "album/recipe.jpg",     badge: "Web",  url: "https://qwet-ryu.github.io/Recipe-SKL/" },
      { tipe: "link", judul: "Products Explorer", gambar: "album/product.jpg",     badge: "Web",  url: "https://qwet-ryu.github.io/JS-Products/" },
      { tipe: "link", judul: "Students Management", gambar: "album/student.jpg",     badge: "Web",  url: "https://qwet-ryu.github.io/JS/" },
    ]
  },
  language: {
    judul: "Language",
    items: [
      { tipe: "link", judul: "Kitabah Pengalaman", gambar: "album/drive.webp", badge: "Drive",   url: "https://drive.google.com/file/d/1_5zr9o0FJHZqMR0jhJehkqfZmjYutgAA/view" },
      { tipe: "link", judul: "Qiraah",             gambar: "album/drive.webp", badge: "Drive",   url: "https://drive.google.com/file/d/14Jws2jlZ5Cylfx2u8rXzQjLIGejdfAA-/view" },
      { tipe: "link", judul: "Percakapan Liburan", gambar: "album/yt.webp",    badge: "YouTube", url: "https://youtu.be/JWN-uJtpqX8" },
      { tipe: "link", judul: "Ujian Qiraah",       gambar: "album/yt.webp",    badge: "YouTube", url: "https://youtu.be/DqeX27aUQCc" },
      { tipe: "link", judul: "Cerita Orang Tua",   gambar: "album/yt.webp",    badge: "YouTube", url: "https://youtube.com/shorts/kpGV5rZg5Sg" },
      { tipe: "link", judul: "English Collection", gambar: "album/drive.webp",    badge: "Drive", url: "https://drive.google.com/drive/folders/1KQjy0X9q79ScMhrmZe2Bmm7ey4NMj10w?usp=sharing" },

    ]
  },
  multimedia: { judul: "Multimedia", items: [
    { tipe: "link", judul: "Unity Certificate", gambar: "album/unity-essentials.1.png", badge: "link", url: "https://www.credly.com/badges/1c392d87-8a1d-45d5-a8eb-594b60e55c25/public_url" },
    { tipe: "zoom", judul: "Render Kopi", gambar: "album/Cup.png" },
    { tipe: "zoom", judul: "Render Es Krim", gambar: "album/Ice Cream.png" },
    { tipe: "zoom", judul: "Render Kucing", gambar: "album/kitty.png" },
    { tipe: "link", judul: "Unity Game", gambar: "album/Unity-New-Logo.png", badge: "link", url: "https://play.unity.com/en/games/4c7ca624-c2d6-403e-a118-b114e06d3d2e/my-first-game" },

  ] },
  diniyyah: {
    judul: "Diniyyah",
    items: [
      { tipe: "zoom", judul: "Poster Tahaji", gambar: "album/tahaji real.jpg" },
      { tipe: "link", judul: "Tahaji Surah Al-Fatihah", gambar: "album/yt.webp", badge: "YouTube", url: "https://youtu.be/MHGA_Wkdfmg" },
      { tipe: "link", judul: "Tasmi' Juz 30", gambar: "album/drive.webp", badge: "Drive", url: "https://drive.google.com/file/d/1ki2Yqt0XHExiMRv6eFnyeCLU0gg6N-HE/view" },
      { tipe: "link", judul: "Tasmi' Juz 29", gambar: "album/drive.webp", badge: "Drive", url: "https://drive.google.com/file/d/1RF9Fv2712DcDD376YiQ3ePo-6G7mh0GF/view" },
      { tipe: "link", judul: "Tasmi' Juz 28", gambar: "album/drive.webp", badge: "Drive", url: "https://drive.google.com/file/d/1k0g8r7x6v5n3j9Z2z4y5y5y5y5y5y5y/view" },
      { tipe: "link", judul: "Syarh Aqidatuna", gambar: "album/aqidatuna.png", badge: "Web", url: "https://ryu-syarh-aqidatuna.lovable.app" },
      { tipe: "link", judul: "Syarh Fathul-Ali", gambar: "album/fathul-ali.png", badge: "Web", url: "https://ryu-syarh-fathul-ali.lovable.app" },
      { tipe: "link", judul: "Syarh Nabiyyuna", gambar: "album/nabiyyuna.png", badge: "Web", url: "https://ryu-syarh-nabiyyuna.lovable.app" },
    ]
  }
};


const galeri      = document.getElementById("galeri");
const galeriJudul = document.getElementById("galeri-judul");
const galeriGrid  = document.getElementById("galeri-grid");

function buatKartu(item) {
  // link = <a>, zoom = <button>, info = <div> (cuma tampil, tidak bisa diklik)
  const tag = item.tipe === "link" ? "a" : item.tipe === "zoom" ? "button" : "div";
  const kartu = document.createElement(tag);
  kartu.className = "galeri-kartu";

  if (item.tipe === "link") {
    kartu.href = item.url;
    kartu.target = "_blank";
    kartu.rel = "noopener noreferrer";
  } else if (item.tipe === "zoom") {
    kartu.type = "button";
  } else {
    kartu.classList.add("galeri-kartu-info");
  }

  const img = document.createElement("img");
  img.src = item.gambar;
  img.alt = item.judul;
  img.loading = "lazy";

  const judul = document.createElement("h3");
  judul.textContent = item.judul;

  const badge = document.createElement("span");
  badge.className = "galeri-badge";
  badge.textContent = item.tipe === "zoom" ? "Zoom" : item.badge;

  if (item.tipe === "link") kartu.dataset.sfx = "klik";
  if (item.tipe === "zoom") kartu.dataset.sfx = "zoom";

  kartu.append(img, judul, badge);
  if (item.tipe === "zoom") kartu.addEventListener("click", () => bukaLightbox(img));
  return kartu;
}


function tampilkanGaleri(nama) {
  const data = galeriData[nama.toLowerCase()];
  if (!data) return;

  galeriJudul.textContent = data.judul;
  galeriGrid.replaceChildren();

  if (data.items.length === 0) {
    const kosong = document.createElement("p");
    kosong.className = "galeri-kosong";
    kosong.textContent = "Belum ada isi.";
    galeriGrid.append(kosong);
  } else {
    data.items.forEach((item, i) => {
      const kartu = buatKartu(item);
      kartu.style.setProperty('--delay', `${i * 0.06}s`);
      galeriGrid.append(kartu);
      pasangReveal(kartu);
    });
  }

  galeri.hidden = false;
  galeri.classList.remove("muncul");
  void galeri.offsetWidth;   // restart animasi muncul
  galeri.classList.add("muncul");
  galeri.scrollIntoView({ behavior: "smooth", block: "start" });
}



// SNAKE BG
const UKURAN_KOTAK = 22;
const CELAH = 4;
const KECEPATAN = 140;
const PANJANG_ULAR = 10;
const LAMA_JEJAK = 2500;
const WARNA_ULAR = ["#e11d48", "#2563eb"];

function buatLatarUlar(section) {
  const canvas = document.createElement("canvas");
  canvas.className = "latar-ular";
  canvas.setAttribute("aria-hidden", "true");
  section.prepend(canvas);

  const ctx = canvas.getContext("2d");
  let kolom = 0;
  let baris = 0;
  let ularList = [];
  let jejak = [];
  let terlihat = false;
  let waktuLangkah = 0;
  let lebarLama = 0;
  const diam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ularBaru(warna, urutan) {
    const x = Math.floor(kolom * (urutan === 0 ? 0.25 : 0.75));
    const y = Math.floor(baris * (urutan === 0 ? 0.3 : 0.7));
    const arah = urutan === 0 ? { x: 1, y: 0 } : { x: -1, y: 0 };
    const badan = [];
    for (let i = 0; i < PANJANG_ULAR; i++) {
      badan.push({ x: x - arah.x * i, y: y - arah.y * i });
    }
    return { warna, arah, badan, sisaLurus: 4 };
  }

  function aturUkuran() {
    const rasio = window.devicePixelRatio || 1;
    const lebar = section.clientWidth;
    const tinggi = section.clientHeight;
    canvas.width = lebar * rasio;
    canvas.height = tinggi * rasio;
    ctx.setTransform(rasio, 0, 0, rasio, 0, 0);
    kolom = Math.ceil(lebar / UKURAN_KOTAK);
    baris = Math.ceil(tinggi / UKURAN_KOTAK);
    if (lebar !== lebarLama) {
      ularList = WARNA_ULAR.map(ularBaru);
      jejak = [];
      lebarLama = lebar;
    } else {
      ularList.forEach((ular) => ular.badan.forEach((bagian) => { bagian.y %= baris; }));
      jejak = jejak.filter((j) => j.y < baris);
    }
    gambar(performance.now());
  }

  function belok(ular) {
    if (ular.sisaLurus > 0) {
      ular.sisaLurus--;
      return;
    }
    const kiriKanan = Math.random() < 0.5 ? 1 : -1;
    ular.arah = { x: -ular.arah.y * kiriKanan, y: ular.arah.x * kiriKanan };
    ular.sisaLurus = 3 + Math.floor(Math.random() * 8);
  }

  function langkah(waktu) {
    for (const ular of ularList) {
      belok(ular);
      const kepala = ular.badan[0];
      const baru = {
        x: (kepala.x + ular.arah.x + kolom) % kolom,
        y: (kepala.y + ular.arah.y + baris) % baris
      };
      ular.badan.unshift(baru);
      const ekor = ular.badan.pop();
      jejak.push({ x: ekor.x, y: ekor.y, lahir: waktu });
    }
    jejak = jejak.filter((j) => waktu - j.lahir < LAMA_JEJAK);
  }

  function kotak(x, y) {
    return [x * UKURAN_KOTAK + CELAH / 2, y * UKURAN_KOTAK + CELAH / 2, UKURAN_KOTAK - CELAH, UKURAN_KOTAK - CELAH];
  }

  function gambar(waktu) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const j of jejak) {
      const sisa = 1 - (waktu - j.lahir) / LAMA_JEJAK;
      ctx.globalAlpha = sisa;
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "rgba(0, 0, 0, 0.25)";
      ctx.lineWidth = 1;
      const [x, y, w, h] = kotak(j.x, j.y);
      ctx.fillRect(x, y, w, h);
      ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
    }

    for (const ular of ularList) {
      ctx.fillStyle = ular.warna;
      ular.badan.forEach((bagian, i) => {
        ctx.globalAlpha = i === 0 ? 1 : 0.85;
        ctx.fillRect(...kotak(bagian.x, bagian.y));
      });
    }
    ctx.globalAlpha = 1;
  }

  function putar(waktu) {
    if (!terlihat) return;
    if (waktu - waktuLangkah >= KECEPATAN) {
      langkah(waktu);
      waktuLangkah = waktu;
    }
    gambar(waktu);
    requestAnimationFrame(putar);
  }

  new ResizeObserver(aturUkuran).observe(section);

  if (diam) return;

  new IntersectionObserver(([entri]) => {
    const tadiTerlihat = terlihat;
    terlihat = entri.isIntersecting;
    if (terlihat && !tadiTerlihat) requestAnimationFrame(putar);
  }).observe(section);
}

document.querySelectorAll(".deskripsi, .bidang, .galeri").forEach(buatLatarUlar);

// SCROLL REVEAL
const targetReveal = [
  '.carousel',
  '.hero-nama span',
  '.bidang-judul',
  '.panggung',
  '.btn-confirm',
  '.footer-judul',
  '.sosmed li'
];

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    entry.target.classList.toggle('tampil', entry.isIntersecting);
  });
}, { threshold: 0.15, rootMargin: '0px 0px -5% 0px' });

function pasangReveal(el) {
  el.classList.add('reveal');
  revealObserver.observe(el);
}

document.querySelectorAll(targetReveal.join(',')).forEach(pasangReveal);

document.querySelectorAll('.sosmed li').forEach((li, i) => {
  li.style.setProperty('--delay', `${i * 0.06}s`);
});

// SFX
const sfxFiles = {
  klik: 'sfx/link.wav',
  zoom: 'sfx/open.wav',
  geser: 'sfx/shuffle.mp3',
  confirm: 'sfx/confirm.wav',
  tutup: 'sfx/close.wav',
};

const sfx = {};
Object.entries(sfxFiles).forEach(([nama, path]) => {
  const audio = new Audio(path);
  audio.preload = 'auto';
  audio.volume = 0.4;
  sfx[nama] = audio;
});

let sfxNyala = localStorage.getItem('sfx') !== 'off';

function playSfx(nama) {
  const audio = sfx[nama];
  if (!sfxNyala || !audio) return;
  const suara = audio.cloneNode();
  suara.volume = audio.volume;
  suara.play().catch(() => {});
}

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-sfx]');
  if (el) playSfx(el.dataset.sfx);
});

document.addEventListener('mouseover', (e) => {
  const el = e.target.closest('[data-sfx-hover]');
  if (el && !el.contains(e.relatedTarget)) playSfx(el.dataset.sfxHover);
});
