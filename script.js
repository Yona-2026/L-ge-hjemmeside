// Mobil-navigation
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
});

navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
});

// Åbnings-status: vis om klinikken er åben lige nu
(function updateOpenStatus() {
    const status = document.querySelector('.status');
    if (!status) return;

    const hours = {
        1: { open: 8, close: 16 },
        2: { open: 8, close: 16 },
        3: { open: 8, close: 18 },
        4: { open: 8, close: 16 },
        5: { open: 8, close: 14 },
    };

    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours() + now.getMinutes() / 60;
    const today = hours[day];

    const dot = status.querySelector('.dot');

    if (today && hour >= today.open && hour < today.close) {
        const closeH = String(today.close).padStart(2, '0') + ':00';
        status.innerHTML = `<span class="dot"></span> Åben nu · Lukker ${closeH}`;
    } else {
        status.innerHTML = `<span class="dot" style="background:#ef4444;"></span> Lukket · Ring 1813 ved akut behov`;
    }
})();
