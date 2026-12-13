// Database alat AI khusus Guru berdasarkan kategori
// 1. TOGGLE MENU MOBILE (HAMBURGER)
    const hamburgerBtn = document.getElementById("hamburger-btn");
    const navMenu = document.getElementById("nav-menu");

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener("click", () => {
            hamburgerBtn.classList.toggle("active");
            navMenu.classList.toggle("open");
        });

        // Tutup menu saat link di klik (pada mode mobile)
        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                hamburgerBtn.classList.remove("active");
                navMenu.classList.remove("open");
            });
        });
    }

    // 2. EFEK NAVBAR SAAT DI-SCROLL
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 30) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });
// Ubah bagian "image" sesuai dengan nama folder dan file gambar milikmu (misal: "assets/quizizz.png")
const aiData = [
    // Soal
    { 
        name: "Quizizz AI", 
        category: "Soal", 
        image: "img/quizizz.jpg",
        url: "https://quizizz.com",
        desc: "Membuat kuis, soal latihan, dan kuis interaktif secara otomatis dari teks atau dokumen PDF.",
        prompt: "Buatkan 10 soal pilihan ganda tentang [Topik Pelajaran] untuk siswa kelas [Jenjang Kelas] lengkap dengan kunci jawaban dan pembahasan singkat untuk setiap soal."
    },
    
    // Materi
    { 
        name: "MagicSchool AI", 
        category: "Materi", 
        image: "img/magicschool.jpg",
        url: "https://www.magicschool.ai",
        desc: "Platform AI lengkap untuk guru: buat RPP/Modul Ajar, materi ajar, penyesuaian tingkat teks, dan rubrik penilaian.",
        prompt: "Buatkan RPP / Modul Ajar Kurikulum Merdeka untuk mata pelajaran [Mapel] topik [Topik] durasi 2x45 menit, mencakup tujuan pembelajaran, kegiatan inti, dan asesmen."
    },
    // Presentasi
    { 
        name: "Gamma App", 
        category: "Presentasi", 
        image: "img/gamma.jpg",
        url: "https://gamma.app",
        desc: "Membuat slide presentasi pembelajaran yang estetis dan interaktif hanya dari perintah teks (prompt).",
        prompt: "Buat presentasi 8 slide tentang [Topik Materi] dengan gaya bahasa yang menarik untuk siswa SMK/SMA, sertakan poin-poin penting dan contoh penerapan di dunia nyata."
    }
];

const aiContainer = document.getElementById("aiContainer");
const searchInput = document.getElementById("searchInput");
const categoryCards = document.querySelectorAll(".cardguru");

// Elemen Modal
const promptModal = document.getElementById("promptModal");
const modalTitle = document.getElementById("modalTitle");
const modalPromptText = document.getElementById("modalPromptText");
const modalVisitLink = document.getElementById("modalVisitLink");
const closeModal = document.getElementById("closeModal");
const copyPromptBtn = document.getElementById("copyPromptBtn");

// Fungsi menampilkan kartu AI
function renderCards(cards) {
    aiContainer.innerHTML = "";
    
    if (cards.length === 0) {
        aiContainer.innerHTML = `<p style="color: var(--text-muted); text-align: center; grid-column: 1 / -1; padding: 2rem;">Tidak ada AI yang cocok dengan pencarian Anda.</p>`;
        return;
    }

    cards.forEach((item) => {
        const cardElement = document.createElement("div");
        cardElement.className = "ai-card";
        
        // Placeholder otomatis jika file gambar lokal belum diisi
        const fallbackImg = `https://placehold.co/600x320/1e293b/f59e0b?text=${encodeURIComponent(item.name)}`;

        cardElement.innerHTML = `
            <div class="card-image-wrapper">
                <img src="${item.image}" alt="Logo ${item.name}" onerror="this.onerror=null; this.src='${fallbackImg}';">
                <span class="badge">${item.category}</span>
            </div>
            <div class="card-body">
                <h3>${item.name}</h3>
                <p>${item.desc}</p>
                <div class="card-actions">
                    <button class="btn-prompt" onclick="openPromptModal('${item.name.replace(/'/g, "\\'")}')">✨ Prompt Template</button>
                    <a href="${item.url}" target="_blank" class="btn-link">Buka AI ↗</a>
                </div>
            </div>
        `;
        aiContainer.appendChild(cardElement);
    });
}

// Fungsi membuka Modal Prompt
function openPromptModal(aiName) {
    const selectedAI = aiData.find(ai => ai.name === aiName);
    if (!selectedAI) return;

    modalTitle.textContent = `Prompt Template: ${selectedAI.name}`;
    modalPromptText.textContent = selectedAI.prompt;
    modalVisitLink.href = selectedAI.url;
    copyPromptBtn.textContent = "Salin Prompt";
    
    promptModal.classList.add("show");
}

// Tutup Modal
closeModal.addEventListener("click", () => {
    promptModal.classList.remove("show");
});

promptModal.addEventListener("click", (e) => {
    if (e.target === promptModal) {
        promptModal.classList.remove("show");
    }
});

// Fitur Salin Prompt ke Clipboard
copyPromptBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(modalPromptText.textContent).then(() => {
        copyPromptBtn.textContent = "✔ Tersalin!";
        setTimeout(() => {
            copyPromptBtn.textContent = "Salin Prompt";
        }, 2000);
    });
});

// 1. Filter Berdasarkan Klik Kategori
categoryCards.forEach(card => {
    card.addEventListener("click", () => {
        categoryCards.forEach(c => c.classList.remove("active-card"));
        card.classList.add("active-card");

        const categoryName = card.getAttribute("data-category");
        searchInput.value = ""; 

        if (categoryName === "Semua") {
            renderCards(aiData);
        } else {
            const filtered = aiData.filter(ai => ai.category.toLowerCase() === categoryName.toLowerCase());
            renderCards(filtered);
        }
    });
});

// 2. Filter Berdasarkan Pencarian Teks
searchInput.addEventListener("input", (e) => {
    const keyword = e.target.value.toLowerCase();
    
    categoryCards.forEach(c => c.classList.remove("active-card"));

    const filtered = aiData.filter(ai => 
        ai.name.toLowerCase().includes(keyword) || 
        ai.desc.toLowerCase().includes(keyword) ||
        ai.category.toLowerCase().includes(keyword)
    );
    
    renderCards(filtered);
});

// Tampilkan semua AI secara otomatis saat halaman pertama kali dibuka
renderCards(aiData);