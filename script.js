// Initialize Lucide Icons
lucide.createIcons();

// --- LIGHTBOX LOGIC (Melebarkan Foto) ---
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const triggers = document.querySelectorAll('.gallery-trigger');
const closeBtn = document.getElementById('closeLightbox');

triggers.forEach(img => {
    img.addEventListener('click', () => {
        const src = img.getAttribute('src');
        lightboxImg.src = src;
        lightbox.classList.remove('hidden');
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop scrolling
    });
});

const closeAll = () => {
    lightbox.classList.add('hidden');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto'; // Re-enable scrolling
};

closeBtn.addEventListener('click', closeAll);
lightbox.addEventListener('click', (e) => {
    if (e.target !== lightboxImg) closeAll();
});
// --- DAFTAR MURID ---
const namaMurid = [
    "Abrian Navato", "Agustina", "  Aira", "Aisyah Kumalas",
    "Alena Puspitas", "Amelia", "Andrew Fransisco", "Anggung Septiani",
    "Arjun Putra", "Bagas Gastanyol", "Bagus Sholihin", "Bella Anugrah",
    "Chintya ", "Darmadi", "Dea S.A", "Deli Oktavia",
    "Eko Sanjaya", "Evita Lestari", "Faqi", "Flora ",
    "Glen Aliski", "Intan Regita K.P", "Jihad Rapi Akbar", "Jio Sugara",
    "Joergy Lorenzo ", "Kiemas Dempo ", "Lolita",
   "Mia Permata Sari", "Novi Angrani", "Propesor Okta", "Padil Gm",
   "Raisa Ramadani", "Rena Oktaviani", "Reza Ananda", "Sabil Sastra", "Septa Arpindo"
];

const muridGrid = document.getElementById('murid-grid');
if (muridGrid) {
    namaMurid.forEach((nama, index) => {
        const card = document.createElement('div');
        card.className = 'neon-card p-4 rounded-xl flex items-center gap-4 text-left';
        card.innerHTML = `
            <span class="text-[10px] text-purple-500 font-bold opacity-50">${String(index + 1).padStart(2, '0')}</span>
            <span class="text-sm font-medium">${nama}</span>
        `;
        muridGrid.appendChild(card);
    });
}
// --- JADWAL PELAJARAN ---
const jadwalData = [
    { 
        hari: 'Senin', 
        pelajaran: [
            { mapel: 'Bahasa Indonesia', jam: '08.15 - 09.25' },
            { mapel: 'Matematika (MTK)', jam: '09.25 - 10.50' },
            { mapel: 'PJOK', jam: '10.50 - 12.00' },
            { mapel: 'Seni Budaya',jam: '12.30 - 13.40' },
            { mapel: 'Mulok', jam: '13.40 - 14.50'}
            
        ] 
    },
    { 
        hari: 'Selasa', 
        pelajaran: [
            { mapel: 'kimia', jam: '07.45 - 09.25' },
            { mapel: 'B.Indo', jam: '09.25 - 10.50' },
            { mapel: 'Fisika', jam: '10.50 - 12.00' }, 
            { mapel: 'B.Ingris', jam: '08.45 - 10.15' }, 
            { mapel: 'PJOK', jam: '10.45 - 12.15' }
            
            
        ] 
    }, 
        {
        hari: 'Selasa',
        pelajaran: [
            { mapel: 'Biologi', jam: '07.15 - 08.45' },
            { mapel: 'Sejarah', jam: '08.45 - 10.15' },
            { mapel: 'Olahraga', jam: '10.45 - 12.15' },
            { mapel: 'Sejarah', jam: '08.45 - 10.15' },
            { mapel: 'Olahraga', jam: '10.45 - 12.15' }
            
            
        ]
    },
    {
        hari: 'Rabu',
        pelajaran: [
            { mapel: 'Geografi', jam: '07.45 - 09.30' },
            { mapel: 'Sejarah', jam: '09.30- 10.05' },
            { mapel: 'PPKN', jam: '10.20 - 11.30' },
            { mapel: 'Matematika', jam: '11.30 - 13.10' },
            { mapel: 'Biologi', jam: '13.10 - 14.55' }
            
            
        ]
    }, 
        {
        hari: 'Kamis',
        pelajaran: [
            { mapel: 'Pai', jam: '07.45 - 9.30' },
            { mapel: 'Sejarah', jam: '09.30- 10.55' },
            { mapel: 'Informatika', jam: '10.55 - 12.35' },
            { mapel: 'Kimia', jam: '12.35 - 13.10' },
            { mapel: 'Ekonomi', jam: '13.10 - 14.55' }
            
            
        ]
    }, 
        {
        hari: 'Jumat',
        pelajaran: [
            { mapel: 'Bk', jam: '08.50 - 09.25' },
            { mapel: 'Sosiologi', jam: '09.25 - 11.25' }
            
            
            
        ]
    }
];

const gridJadwal = document.getElementById('jadwal-grid');
if (gridJadwal) {
    gridJadwal.className = "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left";
    jadwalData.forEach(item => {
        const dayCard = document.createElement('div');
        dayCard.className = 'neon-card rounded-2xl p-6';
        let listHtml = '';
        item.pelajaran.forEach(p => {
            listHtml += `
                <div class="schedule-item">
                    <span class="text-xs text-gray-300 font-medium">${p.mapel}</span>
                    <span class="time-tag">${p.jam}</span>
                </div>
            `;
        });
        dayCard.innerHTML = `
            <h3 class="text-purple-400 font-bold text-center mb-4 uppercase tracking-[0.2em] border-b border-purple-500/10 pb-2 text-xs">${item.hari}</h3>
            <div class="space-y-1">${listHtml}</div>
        `;
        gridJadwal.appendChild(dayCard);
    });
}

// --- PESAN ---
const messageForm = document.getElementById('messageForm');
const messageWall = document.getElementById('messageWall');

const createMessageElement = (name, type, content, time) => {
    const div = document.createElement('div');
    div.className = 'bg-white/5 p-4 rounded-xl border-l-2 border-purple-500 mb-4';
    div.innerHTML = `
        <div class="flex justify-between items-center mb-1">
            <span class="text-purple-400 font-bold text-[10px] uppercase">${name} <span class="text-gray-600 font-normal lowercase ml-1">[${type}]</span></span>
            <span class="text-[9px] text-gray-600">${time}</span>
        </div>
        <p class="text-sm text-gray-300">${content}</p>
    `;
    return div;
};

if (messageForm) {
    messageForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('senderName').value;
        const type = document.getElementById('msgType').value;
        const content = document.getElementById('msgContent').value;
        const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        const newMessage = createMessageElement(name, type, content, timeStr);
        messageWall.prepend(newMessage);
        messageForm.reset();
        messageWall.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

window.onload = () => {
    const welcomeMsg = createMessageElement('Admin', 'Info', 'Dinding Pesan Aktif!', 'Online');
    messageWall.appendChild(welcomeMsg);
};