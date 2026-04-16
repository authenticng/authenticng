// Change Navigation style on scroll
window.addEventListener('scroll', function() {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.style.padding = "10px";
        nav.style.backgroundColor = "#f8f9fa";
    } else {
        nav.style.padding = "15px";
        nav.style.backgroundColor = "#ffffff";
    }
});

// Mock Weather Update
document.addEventListener('DOMContentLoaded', () => {
    const weatherBox = document.getElementById('weather-text');
    const cities = ["Lagos: 31°C", "Abuja: 29°C", "Port Harcourt: 28°C"];
    let i = 0;

    setInterval(() => {
        weatherBox.textContent = cities[i];
        i = (i + 1) % cities.length;
    }, 3000);
});
